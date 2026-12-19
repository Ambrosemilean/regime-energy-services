-- Company Profile content for the About Us module (/company-history).
-- Upserts the single active profile row with the official Regime Gas Plant
-- company profile copy. The page falls back to this copy anyway, but seeding
-- keeps the admin Company Profile form consistent with the live site.

insert into company_profile (
  company_name,
  tagline,
  short_description,
  full_description,
  vision,
  mission,
  core_values,
  is_active
)
values (
  'Regime Energy Services Limited',
  'Regime Gas Plant — Clean, Affordable and Accessible Cooking Gas',
  'Regime Energy Services Limited, owners of Regime Gas Plant, makes cooking gas easily affordable and accessible to urban dwellers across the South East.',
  E'Liquefied Petroleum Gas otherwise known as cooking gas is the cleanest form of fossil fuel and is therefore highly recommended by government for use in homes because of its very low carbon emission index.\n\nIn order to encourage its use among the vast population of Nigerians, especially those who are resident in the South East, Regime Energy Services Limited, owners of Regime Gas Plant, is making tremendous efforts at making sure cooking gas is easily affordable and accessible to the ever-growing and teeming population of urban dwellers.',
  'To maintain global leadership position in the oil and gas industry with the provision of finest products and services.',
  'To provide high quality products and services in the oil and gas industry for the common good of our esteemed customers.',
  E'Safety First\nQuality You Can Trust\n100% Metre Accuracy\nCustomer Friendliness\nAffordability and Accessibility',
  true
)
on conflict (id) do nothing;

-- If a profile row already exists, update it in place instead.
update company_profile
set
  company_name = 'Regime Energy Services Limited',
  tagline = 'Regime Gas Plant — Clean, Affordable and Accessible Cooking Gas',
  short_description = 'Regime Energy Services Limited, owners of Regime Gas Plant, makes cooking gas easily affordable and accessible to urban dwellers across the South East.',
  full_description = E'Liquefied Petroleum Gas otherwise known as cooking gas is the cleanest form of fossil fuel and is therefore highly recommended by government for use in homes because of its very low carbon emission index.\n\nIn order to encourage its use among the vast population of Nigerians, especially those who are resident in the South East, Regime Energy Services Limited, owners of Regime Gas Plant, is making tremendous efforts at making sure cooking gas is easily affordable and accessible to the ever-growing and teeming population of urban dwellers.',
  vision = 'To maintain global leadership position in the oil and gas industry with the provision of finest products and services.',
  mission = 'To provide high quality products and services in the oil and gas industry for the common good of our esteemed customers.',
  core_values = E'Safety First\nQuality You Can Trust\n100% Metre Accuracy\nCustomer Friendliness\nAffordability and Accessibility',
  is_active = true,
  updated_at = now()
where is_active = true;
