function submitForm() 
{

  var name    = document.getElementById('name').value.trim();
  var roll    = document.getElementById('roll').value.trim();
  var dept    = document.getElementById('dept').value;
  var company = document.getElementById('company').value.trim();
  var useful  = document.querySelector('input[name="useful"]:checked');

  var errors = document.querySelectorAll('.err');
  for (var i = 0; i < errors.length; i++) 
  {
    errors[i].style.display = 'none';
  }

  var ok = true;
  if (name    === '') 
    {
      document.getElementById('e1').style.display = 'block'; ok = false; 
    }
  if (roll    === '') 
    { 
      document.getElementById('e2').style.display = 'block'; ok = false; 
    }
  if (dept    === '') 
    { 
      document.getElementById('e3').style.display = 'block'; ok = false; 
    }
  if (company === '') 
    { 
      document.getElementById('e4').style.display = 'block'; ok = false; 
    }
  if (!useful)        
    { 
      document.getElementById('e5').style.display = 'block'; ok = false; 
    }

  if (ok) 
  {
    document.getElementById('form').style.display = 'none';
    document.getElementById('thankyou').style.display = 'block';
  }
}

function resetForm() 
{
  document.getElementById('form').reset();
  document.getElementById('form').style.display = 'block';
  document.getElementById('thankyou').style.display = 'none';
}
