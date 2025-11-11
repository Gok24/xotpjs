// Gokul gokljr github.com/Gok24
document.addEventListener("DOMContentLoaded", function() {
    const op = document.querySelector("xotp")
    if(op){
    l = Number(op.getAttribute("len"))
    typ = op.getAttribute("type")
    mask = op.getAttribute("mask")
    skin = op.getAttribute("skin")


    if(typ&&typ=="num"){

    if(l){
    if(l>0&&l<=10){
        for (let index = 0; index <l; index++) {
            if(index==0){
                op.innerHTML=`<div class="o"><input maxlength="1" type="number" inputmode="numeric" name="" id="" autofocus></div>`
            }else{
                op.innerHTML+=`<div class="o"><input maxlength="1" type="number" inputmode="numeric" name="" id=""></div>`
            } 
        }

        if(mask&&mask!="none"){
          for (let index = 0; index <l; index++) {
            if(index==0){
                op.innerHTML=`<div class="o"><input maxlength="1" type="text" inputmode="numeric" name="" id="" autofocus></div>`
            }else{
                op.innerHTML+=`<div class="o"><input maxlength="1" type="text" inputmode="numeric" name="" id=""></div>`
            } 
        }
        bindparsenum(mask)
        }else{
        bindparser()
      }
      if(skin){
        customskin(skin)
      }else{
        appendstyles()}
    }else{
      op.innerHTML=`<span style="font-family:sans-serif;font-size:0.8rem;font-weight:500;background:#ff3c3c30;padding:5px;border-radius:5px;color:red;">length error: len should be in range of 1 to 10</span>`
        console.error("length error: len should be in range of 1 to 10")
    }}else{
      op.innerHTML=`<span style="font-family:sans-serif;font-size:0.8rem;font-weight:500;background:#ff3c3c30;padding:5px;border-radius:5px;color:red;">set the length</span>`
        console.log("add an attribute len to define the length")
    }
  }
  else if(typ=="alphanum"){
    for (let index = 0; index <l; index++) {
      if(index==0){
          op.innerHTML=`<div class="o"><input maxlength="1" type="text"  name="" id="" autofocus></div>`
      }else{
          op.innerHTML+=`<div class="o"><input maxlength="1" type="text" name="" id=""></div>`
      } 
  }

  if(mask){
    xparsewithmask(mask)
  }else{
  bindparserforalphanum()
  }
  if(skin){
    customskin(skin)
  }else{
    appendstyles()}
  }

  else if(typ=="alpha"){
    for (let index = 0; index <l; index++) {
      if(index==0){
          op.innerHTML=`<div class="o"><input maxlength="1" type="text"  name="" id="" autofocus></div>`
      }else{
          op.innerHTML+=`<div class="o"><input maxlength="1" type="text" name="" id=""></div>`
      } 
  }

  if(mask){
    xparsewithmaskalpha(mask)
  }else{
  bindparserforalpha()
  }
  if(skin){
    customskin(skin)
  }else{
    appendstyles()}
  }

  else{
    op.innerHTML=`<span style="font-family:sans-serif;font-size:0.8rem;font-weight:500;background:#ff3c3c30;padding:5px;border-radius:5px;color:red;">Invalid type</span>`
  }


  function customskin(skin){
    const style = document.createElement('style');
    sks = {
      "dash":`
      @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@200..800');
      xotp,xotp .o input{font-family:Manrope}xotp{display:flex;align-items:center;justify-content:center;gap:7px;margin:30px 0}xotp .o input{width:23px;padding:10px;font-size:1rem;text-align:center;border:none;outline:0;background:#00000000;border-radius:0;border-bottom:3px solid #616161;font-weight:600}xotp .o input[type=number]::-webkit-inner-spin-button,xotp .o input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}xotp .o input[type=number]{-moz-appearance:textfield}xotp .o input:focus{outline:0;border:none;background:rgba(0,0,0,.04);border-bottom:3px solid #616161}`,
      "box":`
      @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@200..800');
      xotp,xotp .o input{font-family:Manrope}xotp{display:flex;align-items:center;justify-content:center;gap:7px;margin:30px 0}xotp .o input{width:23px;padding:10px;font-size:1rem;text-align:center;border:2px solid rgb(0,0,0,0);outline:0;background:#00000000;background:rgba(0,0,0,.04);border-radius:0;font-weight:600}xotp .o input[type=number]::-webkit-inner-spin-button,xotp .o input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}xotp .o input[type=number]{-moz-appearance:textfield}xotp .o input:focus{outline:0;border:2px solid #444;background:rgba(0,0,0,.04)}`,
    "circle":`
      @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@200..800');
      xotp,xotp .o input{font-family:Manrope}xotp{display:flex;align-items:center;justify-content:center;gap:7px;margin:30px 0}xotp .o input{width:23px;padding:10px;font-size:1rem;text-align:center;border:1px solid transparent;outline:rgba(121,121,121,0) solid 2px;background:#f3f3f3;border-radius:30px;font-weight:600}xotp .o input[type=number]::-webkit-inner-spin-button,xotp .o input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}xotp .o input[type=number]{-moz-appearance:textfield}xotp .o input:focus{outline:0;border:2px solid #1e90ff}`
    
    }
      if(skin in sks){
    style.textContent = sks[skin]
      }
      else{
        style.textContent =`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@200..800');
        xotp,xotp .o input{font-family:Manrope}xotp{display:flex;align-items:center;justify-content:center;gap:7px;margin:30px 0}xotp .o input{width:23px;padding:10px;font-size:1rem;text-align:center;border:2px solid rgba(30,143,255,0);outline:rgba(255,255,255,0) solid 1px;background:#f3f3f3;border-radius:10px;font-weight:600}xotp .o input[type=number]::-webkit-inner-spin-button,xotp .o input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}xotp .o input[type=number]{-moz-appearance:textfield}xotp .o input:focus{border:1px solid #1e69ff;outline:rgba(30,143,255,.288) solid 2px}`
      }
    document.head.appendChild(style);
  }

// Gokul gokljr github.com/Gok24

    function appendstyles(){
      const style = document.createElement('style');
      style.textContent =`
      @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@200..800');
      xotp,xotp .o input{font-family:Manrope}xotp{display:flex;align-items:center;justify-content:center;gap:7px;margin:30px 0}xotp .o input{width:23px;padding:10px;font-size:1rem;text-align:center;border:2px solid rgba(30,143,255,0);outline:rgba(255,255,255,0) solid 1px;background:#f3f3f3;border-radius:10px;font-weight:600}xotp .o input[type=number]::-webkit-inner-spin-button,xotp .o input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}xotp .o input[type=number]{-moz-appearance:textfield}xotp .o input:focus{border:1px solid #1e69ff;outline:rgba(30,143,255,.288) solid 2px}`
      document.head.appendChild(style);
    }


    function bindparserforalpha(){
      ois = document.querySelectorAll(".o input")
      ois.forEach((input, i) => {

        input.addEventListener('beforeinput', (e) => {
          if (e.data && /[^a-zA-Z]/.test(e.data)) {
            e.preventDefault();
          }
        });
          input.addEventListener('input', (e) => {
              if (input.value.length > 1) {
                input.value = input.value.slice(0, 1);
              }
        
              const next = ois[i + 1];
              if (input.value.length === 1 && next) next.focus();
              checkAllFilled();
          });
      
          input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && input.value === '') {
              const prev = ois[i - 1];
              if (prev) {
                prev.focus();
                prev.value = '';
                e.preventDefault();
              }
            }
          });
      
          input.addEventListener('paste', (e) => {
              e.preventDefault();
              const pasteData = (e.clipboardData || window.clipboardData).getData('text').replace(/[^a-zA-Z]/g, '');
              const chars = pasteData.split('');
        
              for (let j = 0; j < chars.length && i + j < ois.length; j++) {
                ois[i + j].value = chars[j];
              }
        
              const nextIndex = i + chars.length;
              if (nextIndex < ois.length) {
                ois[nextIndex].focus();
              } else {
                ois[ois.length - 1].focus();
              }
              checkAllFilled();
          })
        });
    }


    
    function bindparserforalphanum(){
      ois = document.querySelectorAll(".o input")
      ois.forEach((input, i) => {

        input.addEventListener('beforeinput', (e) => {
          if (e.data && /[^a-zA-Z0-9]/.test(e.data)) {
            e.preventDefault();
          }
        });
          input.addEventListener('input', (e) => {
              if (input.value.length > 1) {
                input.value = input.value.slice(0, 1);
              }
        
              const next = ois[i + 1];
              if (input.value.length === 1 && next) next.focus();
              checkAllFilled();
          });
      
          input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && input.value === '') {
              const prev = ois[i - 1];
              if (prev) {
                prev.focus();
                prev.value = '';
                e.preventDefault();
              }
            }
          });
      
          input.addEventListener('paste', (e) => {
              e.preventDefault();
              const pasteData = (e.clipboardData || window.clipboardData).getData('text').replace(/[^a-zA-Z0-9]/g, '');
              const chars = pasteData.split('');
        
              for (let j = 0; j < chars.length && i + j < ois.length; j++) {
                ois[i + j].value = chars[j];
              }
        
              const nextIndex = i + chars.length;
              if (nextIndex < ois.length) {
                ois[nextIndex].focus();
              } else {
                ois[ois.length - 1].focus();
              }
              checkAllFilled();
          })
        });
    }

    function bindparsenum(mask){
      const ois = document.querySelectorAll(".o input");
      const realValues = Array(ois.length).fill("");
    
      ois.forEach((input, i) => {

        input.addEventListener('beforeinput', (e) => {
          if (e.data && /[^0-9]/.test(e.data)) {
            e.preventDefault();
          }
        });
        input.addEventListener('input', (e) => {
          let value = e.data || input.value;
    
          if (!value) return;
    
          if (value.length > 1) {
            value = value.slice(0, 1);
          }
    
          realValues[i] = value;
    
          maskvals={"star":"★","star_outline":"⚝","asterisk":"✱","spark":"⯌","dot":"⏺","box":"■","chevron":"⮝","heart":"❤"}

          if(!maskvals[mask]){
            input.value=value
          }else{
          input.value = maskvals[mask];
          }
          const next = ois[i + 1];
          if (value && next) next.focus();
    
          checkAllFilled();
        });
    
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace') {
            if (realValues[i]) {
              realValues[i] = "";
              input.value = "";
            } else {
              const prev = ois[i - 1];
              if (prev) {
                realValues[i - 1] = "";
                prev.value = "";
                prev.focus();
                e.preventDefault();
              }
            }
          }
        });
    
        input.addEventListener('paste', (e) => {
          e.preventDefault();
          const pasteData = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
          const chars = pasteData.split('');
    
          for (let j = 0; j < chars.length && i + j < ois.length; j++) {
            realValues[i + j] = chars[j];
            maskvals={"star":"★","star_outline":"⚝","asterisk":"✱","spark":"⯌","dot":"⏺","box":"■","chevron":"⮝","heart":"❤"}
            ois[i + j].value = maskvals[mask];
          }
    
          const nextIndex = i + chars.length;
          if (nextIndex < ois.length) {
            ois[nextIndex].focus();
          } else {
            ois[ois.length - 1].focus();
          }
    
          checkAllFilled();
        });
      });
    // Gokul gokljr github.com/Gok24
      // Function to check when all inputs are filled
      function checkAllFilled() {
        const allFilled = realValues.every(v => v.length === 1);
        if (allFilled) {
          const value = realValues.join('');
          onAllFilled(value);
        }
      }
    }


    function xparsewithmask(mask){
      const ois = document.querySelectorAll(".o input");
      const realValues = Array(ois.length).fill("");
    
      ois.forEach((input, i) => {

        input.addEventListener('beforeinput', (e) => {
          if (e.data && /[^a-zA-Z0-9]/.test(e.data)) {
            e.preventDefault();
          }
        });
        input.addEventListener('input', (e) => {
          let value = e.data || input.value;
    
          if (!value) return;
    
          if (value.length > 1) {
            value = value.slice(0, 1);
          }
    
          realValues[i] = value;
    
          maskvals={"star":"★","star_outline":"⚝","asterisk":"✱","spark":"⯌","dot":"⏺","box":"■","chevron":"⮝","heart":"❤"}

          if(!maskvals[mask]){
            input.value=value
          }else{
          input.value = maskvals[mask];
          }
          const next = ois[i + 1];
          if (value && next) next.focus();
    
          checkAllFilled();
        });
    
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace') {
            if (realValues[i]) {
              realValues[i] = "";
              input.value = "";
            } else {
              const prev = ois[i - 1];
              if (prev) {
                realValues[i - 1] = "";
                prev.value = "";
                prev.focus();
                e.preventDefault();
              }
            }
          }
        });
    
        input.addEventListener('paste', (e) => {
          e.preventDefault();
          const pasteData = (e.clipboardData || window.clipboardData).getData('text').replace(/[^a-zA-Z0-9]/g, '');
          const chars = pasteData.split('');
          maskvals={"star":"★","star_outline":"⚝","asterisk":"✱","spark":"⯌","dot":"⏺","box":"■","chevron":"⮝","heart":"❤"}

          for (let j = 0; j < chars.length && i + j < ois.length; j++) {
            realValues[i + j] = chars[j];
            ois[i + j].value = maskvals[mask];
          }
    
          const nextIndex = i + chars.length;
          if (nextIndex < ois.length) {
            ois[nextIndex].focus();
          } else {
            ois[ois.length - 1].focus();
          }
    
          checkAllFilled();
        });
      });
    
      // Function to check when all inputs are filled 232232
      function checkAllFilled() {
        const allFilled = realValues.every(v => v.length === 1);
        if (allFilled) {
          const value = realValues.join('');
          onAllFilled(value);
        }
      }
    }
// Gokul gokljr github.com/Gok24
    function xparsewithmaskalpha(mask){
      const ois = document.querySelectorAll(".o input");
      const realValues = Array(ois.length).fill("");
    
      ois.forEach((input, i) => {

        input.addEventListener('beforeinput', (e) => {
          if (e.data && /[^a-zA-Z]/.test(e.data)) {
            e.preventDefault();
          }
        });
        input.addEventListener('input', (e) => {
          let value = e.data || input.value;
    
          if (!value) return;
    
          if (value.length > 1) {
            value = value.slice(0, 1);
          }
    
          realValues[i] = value;
    
          maskvals={"star":"★","star_outline":"⚝","asterisk":"✱","spark":"⯌","dot":"⏺","box":"■","chevron":"⮝","heart":"❤"}

          if(!maskvals[mask]){
            input.value=value
          }else{
          input.value = maskvals[mask];
          }
          const next = ois[i + 1];
          if (value && next) next.focus();
    
          checkAllFilled();
        });
    
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace') {
            if (realValues[i]) {
              realValues[i] = "";
              input.value = "";
            } else {
              const prev = ois[i - 1];
              if (prev) {
                realValues[i - 1] = "";
                prev.value = "";
                prev.focus();
                e.preventDefault();
              }
            }
          }
        });
    
        input.addEventListener('paste', (e) => {
          e.preventDefault();
          const pasteData = (e.clipboardData || window.clipboardData).getData('text').replace(/[^a-zA-Z]/g, '');
          const chars = pasteData.split('');
          maskvals={"star":"★","star_outline":"⚝","asterisk":"✱","spark":"⯌","dot":"⏺","box":"■","chevron":"⮝","heart":"❤"}
    
          for (let j = 0; j < chars.length && i + j < ois.length; j++) {
            realValues[i + j] = chars[j];
            ois[i + j].value = maskvals[mask];
          }
    
          const nextIndex = i + chars.length;
          if (nextIndex < ois.length) {
            ois[nextIndex].focus();
          } else {
            ois[ois.length - 1].focus();
          }
    
          checkAllFilled();
        });
      });
    
      // Function to check when all inputs are filled 98e0ew989
      function checkAllFilled() {
        const allFilled = realValues.every(v => v.length === 1);
        if (allFilled) {
          const value = realValues.join('');
          onAllFilled(value);
        }
      }
    }

    
// Gokul gokljr github.com/Gok24
    function bindparser(){
        ois = document.querySelectorAll(".o input")
        ois.forEach((input, i) => {

          input.addEventListener('beforeinput', (e) => {
            if (e.data && /\D/.test(e.data)) {
              e.preventDefault();
            }
          });


            input.addEventListener('input', (e) => {
                if (input.value.length > 1) {
                  input.value = input.value.slice(0, 1);
                }
          
                const next = ois[i + 1];
                if (input.value.length === 1 && next) next.focus();
                checkAllFilled();
            });
        
            input.addEventListener('keydown', (e) => {
              if (e.key === 'Backspace' && input.value === '') {
                const prev = ois[i - 1];
                if (prev) {
                  prev.focus();
                  prev.value = '';
                  e.preventDefault();
                }
              }
            });
        
            input.addEventListener('paste', (e) => {
                e.preventDefault();
                const pasteData = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
                const chars = pasteData.split('');
          
                for (let j = 0; j < chars.length && i + j < ois.length; j++) {
                  ois[i + j].value = chars[j];
                }
          
                const nextIndex = i + chars.length;
                if (nextIndex < ois.length) {
                  ois[nextIndex].focus();
                } else {
                  ois[ois.length - 1].focus();
                }
                checkAllFilled();
            })
          });
    }

    function onAllFilled(xotp) {
          x = op.getAttribute("onset")
          
          if(x){
          if (x && typeof window[x] === "function") {
            window[x](xotp);
          } else {
            op.innerHTML=`<span style="font-family:sans-serif;font-size:0.8rem;font-weight:500;background:#ff3c3c30;padding:5px;border-radius:5px;color:red;">Function not found: ${x}</span>`
            console.warn("Function not found:", x);
          }
        }
        else{
          op.innerHTML=`<span style="font-family:sans-serif;font-size:0.8rem;font-weight:500;background:#ff3c3c30;padding:5px;border-radius:5px;color:red;">set "onset" to get the value</span>`
          console.warn(`set "onset" to get the value`)
        }
      }
    function checkAllFilled() {
        const allFilled = Array.from(ois).every(input => input.value.length === input.maxLength);
        if (allFilled) {
          const value = Array.from(ois).map(i => i.value).join('');
          onAllFilled(value);
        }
      }

      


    }
      else{
        
      }
  });
  // Gokul gokljr github.com/Gok24