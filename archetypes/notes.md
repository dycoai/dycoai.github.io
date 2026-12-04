+++
title = "{{ replace .Name "-" " " | title }}"
date = {{ .Date }}
draft = true
type = "notes"
topic_id = "{{ .Name }}"
variation = "definition"
subjects = []
weight = 100
math = true
+++

Write your Topic content here. The folder under notes/ assigns its Subject automatically. Add other Subject IDs to subjects = ["another-subject"] above.
