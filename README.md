# Risk Matrix Control

A PCF control for model-driven apps that shows the records of a subgrid as bubbles on a **probability × impact risk matrix** (heat map). Point it at any table with a probability and an impact column: no custom code and no fixed data model.

<img src="images/risk-matrix-demo.gif" width="510" alt="Hovering the bubbles of a 4x4 risk matrix shows each risk's code and description. Two risks in the same spot share one tooltip.">

## Why

Risk registers usually live in a list: a code, a description, a probability and an impact. A list makes it hard to see which risks need attention first.

This control keeps the data where it is and draws it as a risk matrix:

- each record of the subgrid becomes a **bubble**, placed by its probability (X axis) and impact (Y axis);
- the cells are coloured as a **heat map** (green, yellow, red by default, or your own colours);
- users hover a bubble to see the risk, and a **legend** under the matrix lists every risk shown.

It works with any table, any grid size (1×1 to 15×15) and any colour scheme. You only map the columns in the control's properties.

<img src="images/risk-matrix-in-app.png" width="800" alt="Risk Assessment form in a model-driven app with a 4x4 risk matrix. Seven coloured bubbles are placed by probability and severity, with a legend underneath.">

## Features

- **Works with any table**: you choose which columns hold the code, description, probability, impact and (optional) colour.
- **Configurable grid**: from 1×1 up to 15×15 cells, with axes that start at `0` or `1`.
- **Custom heat map**: colour each cell with a small JSON configuration. Without one, a default green / yellow / red layout is used.
- **Colour per risk**: each bubble can take its colour from a column on the record (any CSS colour, such as `#d13438`, `red` or `rgb(0,120,212)`). Risks without a valid colour get a random one.
- **Tooltips**: hover a bubble to see the risk's code and description.
- **Grouped risks**: risks in the same spot are drawn side by side and share one tooltip.
- **Legend** under the matrix with every risk shown and its colour.
- **Custom axis labels**, such as *PROBABILITY / SEVERITY* or *LIKELIHOOD / IMPACT*.
- **All records**: the control loads every page of the subgrid, not just the first one.

<table>
  <tr>
    <th>Grouped risks with a shared tooltip</th>
    <th>Custom heat map (5×5, axes starting at 0)</th>
  </tr>
  <tr>
    <td valign="top"><img src="images/risk-matrix-tooltip.png" width="382" alt="Two risks, R04 and R06, share the point probability 3, severity 3. One tooltip lists both."></td>
    <td valign="top"><img src="images/risk-matrix-custom-colors.png" width="382" alt="5x5 matrix with LIKELIHOOD and IMPACT axes from 0 to 5, cells coloured from green to red, and three risks grouped at likelihood 4, impact 3."></td>
  </tr>
</table>

## How it reads your data

Each record in the subgrid becomes one bubble:

| Matrix element | Comes from |
|---|---|
| Position on the X axis | **X Field** column (number), usually probability |
| Position on the Y axis | **Y Field** column (number), usually impact or severity |
| Label in the tooltip and legend | **Id Field** column, e.g. `R01` |
| Text in the tooltip | **Description Field** column |
| Bubble colour | **Color Field** column (optional) |

For example, these records produce the matrix shown above:

<img src="images/risk-data.png" width="700" alt="Risks subgrid with seven records. Columns: Risk Code, Description, Probability, Severity, Color and Risk Assessment.">
<br> </br>

Bubbles sit on the **grid line crossings**, so a grid of 4 cells has 5 values per axis: with *Grid Size* `4` and *Axis Start Index* `1`, both axes go from **1 to 5**. Records with a probability or impact outside the axes are not shown.

## Setup

The example below shows the risks of a *Risk Assessment*. The same steps work for any table.

### 1. Prepare the columns

On the table that holds the risks (the one shown in the subgrid), you need:

| Column | Type | Example |
|---|---|---|
| Code | Single line of text | `nl_code`: `R01`, `R02`, ... |
| Description | Single line of text | `nl_name`: *Unauthorized access* |
| Probability | Whole Number | `nl_probability`: 1 to 5 |
| Impact | Whole Number | `nl_severity`: 1 to 5 |
| Colour (optional) | Single line of text | `nl_color`: `#d13438` |

### 2. Prepare the view

Choose (or create) the view the subgrid will use, and add **every column from step 1** to it. The control can only read the columns that the view returns.

### 3. Add the control to the form

1. Open the form of the **parent** table (e.g. *Risk Assessment*) in the form designer.
2. Add (or select) a **subgrid** that shows the risks, and set its **Default view** to the view from step 2.
3. In **Components**, select **+ Component** and choose **RiskMatrixControl**.
4. Fill in the properties below, using the columns' **logical names**.
5. Give the section enough height: with the default 4×4 grid and 100 px cells, about 600 px.
6. Select **Done**, then **Save and publish** the form.

### Properties

| Property | Required | Default | Description |
|---|---|---|---|
| Dataset | Yes | | The subgrid's records. Set automatically. |
| Id Field Logical Name | Yes | | Column shown as the bubble's label, e.g. `nl_code`. |
| Description Field Logical Name | Yes | | Column shown in the tooltip, e.g. `nl_name`. |
| X Field Logical Name | Yes | | Number column for the **X axis**, usually probability, e.g. `nl_probability`. |
| Y Field Logical Name | Yes | | Number column for the **Y axis**, usually impact or severity, e.g. `nl_severity`. |
| Color Field Logical Name | | | Text column with a CSS colour for each bubble, e.g. `nl_color`. If empty or invalid, a random colour is used. |
| Grid Size | | `4` | Number of cells per side, from 1 to 15. |
| Axis Start Index | Yes | `Starts at 1` | First value on both axes: `0` or `1`. |
| Cell Size | | `100` | Width and height of each cell, in pixels. |
| X Axis Label | | `PROBABILITY` | Text under the X axis. |
| Y Axis Label | | `IMPACT/SEVERITY` | Text next to the Y axis. |
| Cell Color Configuration | | | JSON with the colour of each cell (see below). |

### Cell Color Configuration

A JSON object with a `colors` map. Each key is `"<row>-<column>"`, counted from the **bottom-left** cell, which is `"1-1"`: rows go up the Y axis and columns go right along the X axis. Keys always start at 1, whatever the *Axis Start Index* is.

Example for a 4×4 grid (16 keys):

```json
{
  "colors": {
    "4-1": "#fff4ce", "4-2": "#fed9cc", "4-3": "#fde7e9", "4-4": "#f4bfbf",
    "3-1": "#dff6dd", "3-2": "#fff4ce", "3-3": "#fed9cc", "3-4": "#fde7e9",
    "2-1": "#dff6dd", "2-2": "#dff6dd", "2-3": "#fff4ce", "2-4": "#fed9cc",
    "1-1": "#dff6dd", "1-2": "#dff6dd", "1-3": "#dff6dd", "1-4": "#fff4ce"
  }
}
```

- The map needs **exactly one key per cell** (*Grid Size* × *Grid Size* keys).
- Every value must be a valid CSS colour (`#rrggbb`, `#rrggbbaa`, `rgb(...)`, a colour name, ...).
- If the JSON is invalid or breaks one of these rules, the default colours are used.

## Good to know

- **Short descriptions**: the tooltip shows about 25 characters of the description and cuts the rest with "...".
- **Random colours** stay the same while the app is open, but can change after the page is reloaded. Fill in the Color column if the colours must always be the same.
- **Read-only**: the matrix only shows the records. To change a risk, open it from a list or subgrid.

## Deploy

To push the control from source to your own environment (for development and testing):

1. Create an authentication profile:
   ```bash
   pac auth create --url https://xyz.crm.dynamics.com
   ```
2. If you already have profiles, list them and select the one you want:
   ```bash
   pac auth list
   pac auth select --index <index of the profile>
   ```
3. Push the control:
   ```bash
   pac pcf push -pp <your publisher prefix>
   ```

## License

[MIT](LICENSE)
