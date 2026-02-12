    const firstNameInput = document.getElementById("firstName");
    const lastNameInput = document.getElementById("lastName");
    const phoneInput = document.getElementById("phone");
    const emailInput = document.getElementById("email");
    const addContactBtn = document.getElementById("addContactBtn");
    const contactList = document.getElementById("contactList");

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    let editIndex = null;

    function renderContacts() {
      contactList.innerHTML = "";
      contacts.forEach((contact, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
          <div class="contact-info">
            <p><strong>${contact.firstName} ${contact.lastName}</strong></p>
            <p>Телефон: ${contact.phone}</p>
            <p>Email: ${contact.email}</p>
          </div>
          <div class="actions">
            <button class="edit">Редагувати</button>
            <button class="delete">Видалити</button>
          </div>
        `;

        // Видалення
        li.querySelector(".delete").addEventListener("click", () => {
          contacts.splice(index, 1);
          localStorage.setItem("contacts", JSON.stringify(contacts));
          renderContacts();
        });

        // Редагування
        li.querySelector(".edit").addEventListener("click", () => {
          firstNameInput.value = contact.firstName;
          lastNameInput.value = contact.lastName;
          phoneInput.value = contact.phone;
          emailInput.value = contact.email;
          editIndex = index;
          addContactBtn.textContent = "Зберегти зміни";
        });

        contactList.appendChild(li);
      });
    }

    addContactBtn.addEventListener("click", () => {
      const contact = {
        firstName: firstNameInput.value.trim(),
        lastName: lastNameInput.value.trim(),
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim(),
      };

      if (!contact.firstName || !contact.lastName || !contact.phone || !contact.email) {
        alert("Будь ласка, заповніть всі поля!");
        return;
      }

      if (editIndex !== null) {
        // Зберегти редагування
        contacts[editIndex] = contact;
        editIndex = null;
        addContactBtn.textContent = "Додати контакт";
      } else {
        contacts.push(contact);
      }

      localStorage.setItem("contacts", JSON.stringify(contacts));
      renderContacts();

      firstNameInput.value = "";
      lastNameInput.value = "";
      phoneInput.value = "";
      emailInput.value = "";
    });

    renderContacts();