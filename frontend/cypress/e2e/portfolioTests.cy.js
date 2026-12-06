// date to make each test unique
const date = Date.now();
const user = {
  firstname: `Tester${date}`,
  lastname: "Tony",
  email: `tony${date}@example.com`,
  password: "testpass12345",
};
const projectTitle = `Tester Tony's Project ${date}`;

describe("Portfolio Web Application", () => {
  it("signs up", () => {
    cy.visit("/signup");
    cy.get("#firstname").type(user.firstname);
    cy.get("#lastname").type(user.lastname);
    cy.get("#email").type(user.email);
    cy.get("#password").type(user.password);
    cy.contains("button", "Sign up").click();
    cy.url().should("include", "/signin");
  });

  it("2. signs in", () => {
    cy.visit("/signin");
    cy.get("#email").type(user.email);
    cy.get("#password").type(user.password);
    cy.contains("button", "Sign in").click();
    cy.url().should("include", "/admin");
    cy.contains("Sign out").should("be.visible");
  });

  it("3. adds a project", () => {
    cy.visit("/signin");
    cy.get("#email").type(user.email);
    cy.get("#password").type(user.password);
    cy.contains("button", "Sign in").click();
    cy.url().should("include", "/admin");

    cy.visit("/admin/projects/new");
    cy.get("#title").type(projectTitle);
    cy.get("#description").type("Created by a Cypress test.");
    cy.get("#completion").type("2025-10-31");
    cy.contains("button", "Save project").click();
    cy.url().should("include", "/admin/projects");
    cy.contains(projectTitle).should("be.visible");
  });

  it("4. edits a project", () => {
    cy.visit("/signin");
    cy.get("#email").type(user.email);
    cy.get("#password").type(user.password);
    cy.contains("button", "Sign in").click();
    cy.url().should("include", "/admin");

    cy.visit("/admin/projects");
    cy.contains("li", projectTitle).contains("a", "Edit").click();
    cy.get("#title").clear().type(`${projectTitle} edited`);
    cy.contains("button", "Save changes").click();
    cy.contains(`${projectTitle} edited`).should("be.visible");
  });

  it("5. deletes test data and signs out", () => {
    cy.visit("/signin");
    cy.get("#email").type(user.email);
    cy.get("#password").type(user.password);
    cy.contains("button", "Sign in").click();
    cy.url().should("include", "/admin");

    cy.visit("/admin/projects");
    cy.on("window:confirm", () => true);
    cy.contains("li", `${projectTitle} edited`)
      .contains("button", "Delete")
      .click();
    cy.contains("li", `${projectTitle} edited`).should("not.exist");

    cy.visit("/admin/users");
    cy.contains("li", `${user.firstname} ${user.lastname}`)
      .contains("button", "Delete")
      .click();
    cy.contains("li", `${user.firstname} ${user.lastname}`).should("not.exist");

    cy.contains("button", "Sign out").click();
    cy.url().should("not.include", "/admin");
    cy.contains("a", "Sign in").should("be.visible");
    cy.visit("/admin");
    cy.url().should("include", "/signin");
  });
});
