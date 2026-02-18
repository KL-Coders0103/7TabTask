var tab1 = {
    title: 'Dropdown',
    xtype: 'panel',
    padding: 20,
    layout: {
        type: 'vbox',
        align: 'start'
    },

    items: [
        {
            xtype: 'component',
            html: '<h2>Select Role</h2>',
            margin: '0 0 15 0'
        },

        {
            xtype: 'component',
            html:
                '<select style="width:260px;height:38px;border-radius:8px;border:1px solid #ccc;padding:6px">' +
                '<option>Select Option</option>' +
                '<option>Doctor</option>' +
                '<option>Nurse</option>' +
                '<option>Medicine</option>' +
                '</select>',
            margin: '0 0 20 0'
        },

        {
            xtype: 'combobox',
            fieldLabel: 'ExtJS Combo',
            width: 320,
            store: ['Doctor', 'Nurse', 'Medicine'],
            queryMode: 'local',
            editable: true
        }
    ]
};
