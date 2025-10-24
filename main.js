(function() {
    const style = document.createElement('style');
    style.textContent = `
        .hff-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                       background: rgba(0,0,0,0.8); z-index: 999999; overflow-y: auto; }
        .hff-container { max-width: 900px; margin: 20px auto; background: white; 
                         border-radius: 12px; padding: 30px; }
        .hff-header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                      color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .hff-form-card { background: #f7fafc; border: 2px solid #e2e8f0; 
                         border-radius: 8px; padding: 20px; margin-bottom: 20px; }
        .hff-hidden { background: #fff5f5; border-color: #fc8181; }
        .hff-field { background: white; border: 1px solid #cbd5e0; border-radius: 6px; 
                     padding: 12px; margin: 8px 0; font-size: 13px; }
        .hff-badge { display: inline-block; padding: 4px 12px; border-radius: 12px; 
                     font-size: 12px; font-weight: bold; margin-right: 8px; }
        .hff-hidden-badge { background: #fc8181; color: white; }
        .hff-visible-badge { background: #68d391; color: white; }
        .hff-close { background: #e53e3e; color: white; border: none; padding: 10px 20px; 
                     border-radius: 6px; cursor: pointer; font-size: 16px; float: right; }
        .hff-close:hover { background: #c53030; }
        .hff-highlight { outline: 3px solid #fc8181; outline-offset: 2px; }
    `;
    document.head.appendChild(style);

    const forms = document.querySelectorAll('form');
    const results = [];

    forms.forEach((form, index) => {
        const isFormHidden = form.type === 'hidden' || 
                            form.style.display === 'none' || 
                            form.style.visibility === 'hidden' ||
                            form.hidden ||
                            window.getComputedStyle(form).display === 'none' ||
                            window.getComputedStyle(form).visibility === 'hidden';

        const fields = [];
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            const isHidden = input.type === 'hidden' || 
                           input.style.display === 'none' || 
                           input.style.visibility === 'hidden' ||
                           input.hidden ||
                           window.getComputedStyle(input).display === 'none' ||
                           window.getComputedStyle(input).visibility === 'hidden';
            
            fields.push({
                type: input.type || input.tagName.toLowerCase(),
                name: input.name || '(no name)',
                value: input.value || '(empty)',
                id: input.id || '(no id)',
                hidden: isHidden,
                element: input
            });
        });

        results.push({
            index: index + 1,
            action: form.action || '(no action)',
            method: form.method || 'GET',
            hidden: isFormHidden,
            fields: fields,
            element: form
        });
    });

    const overlay = document.createElement('div');
    overlay.className = 'hff-overlay';
    
    let html = `
        <div class="hff-container">
            <div class="hff-header">
                <h2 style="margin: 0;">🔍 Hidden Form Finder Results</h2>
                <p style="margin: 10px 0 0 0;">Found ${forms.length} form(s) on this page</p>
            </div>
            <button class="hff-close" onclick="this.closest('.hff-overlay').remove()">✕ Close</button>
    `;

    if (results.length === 0) {
        html += '<p style="text-align: center; padding: 40px;">No forms found on this page.</p>';
    }

    results.forEach(form => {
        const hiddenFieldCount = form.fields.filter(f => f.hidden).length;
        html += `
            <div class="${form.hidden ? 'hff-form-card hff-hidden' : 'hff-form-card'}">
                <div class="hff-header">
                    <h3 style="margin: 0;">Form #${form.index}</h3>
                    <span class="hff-badge ${form.hidden ? 'hff-hidden-badge' : 'hff-visible-badge'}">
                        ${form.hidden ? '👻 HIDDEN FORM' : '👁️ VISIBLE'}
                    </span>
                </div>
                <div style="margin: 15px 0;">
                    <div class="hff-field"><strong>Action:</strong> ${form.action}</div>
                    <div class="hff-field"><strong>Method:</strong> ${form.method.toUpperCase()}</div>
                    <div class="hff-field"><strong>Total Fields:</strong> ${form.fields.length} (${hiddenFieldCount} hidden)</div>
                </div>
                <div>
                    <h4 style="margin: 15px 0 10px 0;">Fields:</h4>
        `;

        form.fields.forEach(field => {
            html += `
                <div class="hff-field ${field.hidden ? 'hff-hidden' : ''}">
                    ${field.hidden ? '<span class="hff-badge hff-hidden-badge">HIDDEN</span>' : ''}
                    <strong>Type:</strong> ${field.type} | 
                    <strong>Name:</strong> ${field.name} | 
                    <strong>ID:</strong> ${field.id} | 
                    <strong>Value:</strong> ${field.value}
                </div>
            `;
        });

        html += '</div></div>';
    });

    html += '</div>';
    overlay.innerHTML = html;
    document.body.appendChild(overlay);

    console.log('%c🔍 Hidden Form Finder Results', 'font-size: 20px; font-weight: bold; color: #667eea;');
    console.log(`Found ${forms.length} form(s)`);
    results.forEach(form => {
        console.log(`\nForm #${form.index} ${form.hidden ? '(HIDDEN)' : ''}:`, form);
    });
})();
