-- Four shortcodes, used in the .qmd pages:
--   {{< gallery people >}}   every photo in photos/people/, ordered and described by photos/captions.csv
--   {{< publications >}}     the list in behavioral-science/publications.yml
--   {{< social ../ >}}       the round link icons
--   {{< tabs science about >}}   links between the pages of a section (science or photography)

local root = quarto.project.directory or "."

local function read(path)
  local f = assert(io.open(root .. "/" .. path, "rb"), "Cannot open " .. path)
  local text = f:read("a"); f:close()
  return text
end

local function esc(s)
  return (s:gsub("&", "&amp;"):gsub("<", "&lt;"):gsub(">", "&gt;"):gsub('"', "&quot;"))
end

local function csv_cells(line)
  local cells, cell, quoted, i = {}, "", false, 1
  while i <= #line do
    local c = line:sub(i, i)
    if quoted then
      if c == '"' and line:sub(i + 1, i + 1) == '"' then cell = cell .. '"'; i = i + 1
      elseif c == '"' then quoted = false
      else cell = cell .. c end
    elseif c == '"' then quoted = true
    elseif c == "," then cells[#cells + 1] = cell; cell = ""
    else cell = cell .. c end
    i = i + 1
  end
  cells[#cells + 1] = cell
  return cells
end

local function gallery(args)
  local cat = pandoc.utils.stringify(args[1])
  local on_disk, names, text = {}, {}, {}
  for _, f in ipairs(pandoc.system.list_directory(root .. "/photos/" .. cat)) do
    if f:lower():match("%.jpg$") then on_disk[f] = true end
  end
  for line in read("photos/captions.csv"):gsub("^\239\187\191", ""):gmatch("[^\r\n]+") do
    local r = csv_cells(line)
    if r[1] == cat then
      if on_disk[r[2]] then
        names[#names + 1] = r[2]; text[r[2]] = r[3] or ""; on_disk[r[2]] = nil
      else
        quarto.log.warning("captions.csv lists " .. cat .. "/" .. r[2] .. ", but there is no such photo. Skipped.")
      end
    end
  end
  local rest = {}
  for f in pairs(on_disk) do rest[#rest + 1] = f end
  table.sort(rest)
  for _, f in ipairs(rest) do names[#names + 1] = f end

  local out = { '<div class="gallery">' }
  for i, f in ipairs(names) do
    if (text[f] or "") == "" then quarto.log.warning(cat .. "/" .. f .. " has no description in captions.csv.") end
    local size = pandoc.image.size(read("photos/" .. cat .. "/thumbs/" .. f))
    out[#out + 1] = string.format(
      '<a class="photo" style="--r:%.4f" href="../photos/%s/%s"><img src="../photos/%s/thumbs/%s" width="%d" height="%d" alt="%s"%s></a>',
      size.width / size.height, cat, f, cat, f, size.width, size.height, esc(text[f] or ""), i > 6 and ' loading="lazy"' or "")
  end
  out[#out + 1] = '</div>\n<script src="../assets/lightbox.js" defer></script>'
  return pandoc.RawBlock("html", table.concat(out, "\n"))
end

local function publications()
  local yml = read("behavioral-science/publications.yml"):gsub("\r", "")
  local pubs = pandoc.read("---\npubs:\n" .. yml .. "\n---\n", "markdown").meta.pubs
  local s = function(v) return v and esc(pandoc.utils.stringify(v)) or "" end
  local function list(want_preprint)
    local out = { '<ol class="pubs">' }
    for _, p in ipairs(pubs) do
      if (p.preprint == true) == want_preprint then
        local authors = s(p.authors):gsub("Valshtein, T%.[ \u{a0}]J%.?", "<strong>%0</strong>", 1)
        if not authors:find("<strong>", 1, true) then authors = authors:gsub("Valshtein, T%.?", "<strong>%0</strong>", 1) end
        if p.shared == true then authors = authors:gsub("([^,]+, [^,]+),", "%1*,", 2) end
        local details = p.details and (", " .. s(p.details)) or ""
        out[#out + 1] = '<li><span class="pub-year">' .. s(p.year) .. '</span><div><a href="https://doi.org/' .. s(p.doi) .. '">'
          .. s(p.title) .. "</a><p>" .. authors .. ". <em>" .. s(p.journal) .. "</em>" .. details .. ".</p></div></li>"
      end
    end
    out[#out + 1] = "</ol>"
    return table.concat(out, "\n")
  end
  return pandoc.RawBlock("html", "<p class=\"fig-note\">* Shared first authorship</p>\n" .. list(false) .. "\n<h3>Preprints</h3>\n" .. list(true))
end

-- {{< social ../ >}}: the row of round link icons. The argument is the path back to the site root.
local function social(args)
  local up = args[1] and pandoc.utils.stringify(args[1]) or ""
  local icon = function(name) return '<i class="bi bi-' .. name .. '" aria-hidden="true"></i>' end
  local links = {
    { "Email", "mailto:valshteint@gmail.com", icon("envelope-fill") },
    { "LinkedIn", "https://www.linkedin.com/in/timothy-valshtein-348185145/", icon("linkedin") },
    { "Instagram", "https://www.instagram.com/tjvalshtein/", icon("instagram") },
    { "Google Scholar", "https://scholar.google.com/citations?user=xlmflx0AAAAJ", '<img src="' .. up .. 'assets/icons/gscholar.png" alt="">' },
    { "Open Science Framework (OSF)", "https://osf.io/m4f7s/", "OSF" },
    { "GitHub", "https://github.com/tvalshtein", icon("github") },
  }
  local out = { '<ul class="social">' }
  for _, l in ipairs(links) do
    out[#out + 1] = string.format('<li><a href="%s" title="%s" aria-label="%s">%s</a></li>', l[2], l[1], l[1], l[3])
  end
  return pandoc.RawBlock("html", table.concat(out, "\n") .. "\n</ul>")
end

-- {{< tabs science works ../ >}}: links between the pages of a section, with the current one marked.
-- The last argument is the path back to the section folder, for pages in subfolders.
local SECTIONS = {
  science = { { "about", "About", "about.html" }, { "works", "Selected Works", "selected-works.html" } },
  photography = { { "overview", "Overview", "index.html" }, { "streets", "Streets", "streets.html" }, { "places", "Places", "places.html" }, { "people", "People", "people.html" },
    { "sports", "Sports", "sports.html" }, { "sundries", "Sundries", "sundries.html" } },
}
local function tabs(args)
  local arg = function(i) return args[i] and pandoc.utils.stringify(args[i]) or "" end
  local out = { '<nav class="tabs" aria-label="In this section">' }
  for _, t in ipairs(SECTIONS[arg(1)]) do
    out[#out + 1] = string.format('<a href="%s%s"%s>%s</a>', arg(3), t[3], t[1] == arg(2) and ' aria-current="true"' or "", t[2])
  end
  return pandoc.RawBlock("html", table.concat(out, "\n") .. "\n</nav>")
end

return { ["gallery"] = gallery, ["publications"] = publications, ["social"] = social, ["tabs"] = tabs }
