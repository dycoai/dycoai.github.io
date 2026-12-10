+++
title = "{{ replace .Name "-" " " | title }}"
date = {{ .Date }}
draft = true
# Empty author fields inherit the site defaults.
# A nonempty author uses its own author_url (empty means no link).
author = ""
author_url = ""
# For multiple authors, replace [] with [{ name = "Name", url = "" }, ...].
authors = []
type = "notes"
topic_id = "{{ .Name }}"
variation = "definition"
subjects = []
weight = 100
math = true
+++

Write your Topic content here. The folder under notes/ assigns its Subject automatically. Add other Subject IDs to subjects = ["another-subject"] above.
