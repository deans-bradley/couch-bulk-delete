### Actual Sample
```json
{
  "_id": "874ae49a703033357943628d477a78e8",
  "_rev": "2-da29a500cbc3b415c3b51a1a778a42d5",
  "Key": "mob_questionnaire-Txt_025",
  "LanguageId": "1137cfd2-3566-4339-9bf2-c311ab85bf21",
  "CompositeKey": "mob_questionnaire-Txt_025__1137cfd2-3566-4339-9bf2-c311ab85bf21",
  "Value": "In the past 2 years, have you taken neotigason, neomercazole or gold medications for the management of psoriasis, arthritis or hyperthyroidism?",
  "$doctype": "Translation"
}
```

### Template Sample
```json
{
  "Key": "{{key}}",
  "LanguageId": "{{languageId}}",
  "CompositeKey": "{{key}}__{{languageId}}",
  "Value": "{{value}}",
  "$doctype": "Translation"
}
```