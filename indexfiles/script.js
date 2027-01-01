"use strict";
const svgAddNew = `
<svg version="1.1" xmlns="http://www.w3.org/2000/svg" style="vertical-align: middle;" xmlns:xlink="http://www.w3.org/1999/xlink" width="20px" height="20px" viewBox="0,0,29.86787,29.86787"><g transform="translate(-225.06606,-165.06607)"><g fill="none" stroke="currentcolor" stroke-width="6.5" stroke-linecap="round" stroke-miterlimit="10"><path d="M240,168.31607v23.36787"/><path d="M228.31606,180h23.36787"/></g></g></svg><!--rotationCenter:14.933935081565238:14.933934467116131-->
`;
const contentLoggedOut = `
            <div class="mainHeader">
                <h3 tabindex="-1" autofocus>Baguette</h3>
                <div class="mainHeaderButtonsContainer">
                    <a href="#plans"><button class="mainHeaderButtons mainHeaderLess">view plans</button></a>
                    <button class="mainHeaderButtons" onclick="clouddataLogin()">login&nbsp;<svg xmlns="http://www.w3.org/2000/svg" height="1.0rem" viewBox="0 -960 960 960" fill="currentcolor" style="vertical-align: middle;"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h560v-280h80v280q0 33-23.5 56.5T760-120H200Zm188-212-56-56 372-372H560v-80h280v280h-80v-144L388-332Z"/></svg></button>
                </div>
                <div class="clear"></div>
            </div>
            <h1>Overview</h1>
            <p>Built with small businesses in mind, Baguette is a web app for managing your commercial bakery. Organize orders and plan baking times for every item, and save all data to the cloud to sync across multiple devices.</p>
            <p>Baguette is free for any professional bakery, including yours!</p>
            <h1>Features</h1>
            <p>Keep track of every bakery item with its name, customer, delivery time and date, payment status, and stage of production! Additionally, keep items organized with color-coding and add additional notes when necessary. Bakery items are displayed on an organized dashboard, with a separate column of items for each day. Items can be reorganized, edited, and even marked as completed. Data can be saved to the cloud to sync the dashboard across multiple devices.</p>
            <h1 id="plans">Plans</h1>
            <p>Baguette is completely free, but there are two different clouddata plans to suit your needs.</p>
            <div class="plansContainer">
                <div class="plansBlock">
                    <h2>Guest</h2>
                    <p>Free access to all of Baguette's tools. Saved clouddata may be overrided by other guests or deleted by the developer at any time. This plan is built for testing Baguette as a "demo" and is the default plan when you login.</p>
                    <button style="float: right;" onclick="clouddataLogin()">try now&nbsp;<svg xmlns="http://www.w3.org/2000/svg" height="1.0rem" viewBox="0 -960 960 960" fill="currentcolor" style="vertical-align: middle;"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h560v-280h80v280q0 33-23.5 56.5T760-120H200Zm188-212-56-56 372-372H560v-80h280v280h-80v-144L388-332Z"/></svg></button>
                </div>
                <div class="plansBlock">
                    <h2>Premium</h2>
                    <p>Free access to all of Baguette's tools, plus exclusive features. This plan includes a private clouddata account specifically for your bakery, so that your bakery planning data will not be overrided by Guest users.</p>
                    <button style="float: right;" onclick="alert('please contact the developer');">request premium plan&nbsp;<svg xmlns="http://www.w3.org/2000/svg" height="1.0rem" viewBox="0 -960 960 960" fill="currentcolor" style="vertical-align: middle;"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h560v-280h80v280q0 33-23.5 56.5T760-120H200Zm188-212-56-56 372-372H560v-80h280v280h-80v-144L388-332Z"/></svg></button>
                </div>
            </div>
            <h1>Legal</h1>
            <p>If you are concerned about your user privacy, you can read our privacy policy <a href="privacy">here</a>. The privacy policy is a disclosure and is not legally binding.</p>
            <p>Baguette is licensed under the <a target="_blank" href="https://github.com/kpoovakan/baguette/blob/main/LICENSE.md">PolyForm Internal Use License</a>. You can use Baguette as a tool for your commercial bakery for internal business use. You can make derivatives of Baguette's source code, but any derivatives you create may not be distributed. The developer and creator of Baguette cannot be held liable for any damages or losses from the use (or inability to use) Baguette. By using Baguette, you agree to the terms defined by our <a target="_blank" href="https://github.com/kpoovakan/baguette/blob/main/LICENSE.md">license</a>.</p>
            <h1>About</h1>
            <p>Built by <a href="https://kpoovakan.github.io">kpoovakan</a>, Baguette is a web app for professional bakeries.</p>
`;
const contentLoggedIn = `
    <h1 style="margin: 0; color: var(--colorAccent);" tabindex="-1" autofocus>Baguette</h1>
    <p class="header">
        <a href="javascript:void(0);" id="saveNowButton" style="pointer-events: none; color: color-mix(in oklab, #00000000 50%, var(--colorForeground));">cloud sync</a>⠀⠀⠀
        <a href="https://github.com/kpoovakan/baguette/blob/main/README.md">help / docs</a>⠀⠀⠀
        <a href="javascript:void(0);" onclick="accountDetailsOpen()">account / team</a>⠀⠀⠀
        <a href="javascript:void(0);" onclick="clouddataLogout()">logout</a>
    </p>
    <button class="svgAddNew" onclick="itemAddOpen()">${svgAddNew}</button>
    <div class="colorCoding" id="colorCoding"></div>

    <div class="dayContainer">
        <div class="dayColumn" id="day1"></div>
        <div class="dayColumn" id="day2"></div>
        <div class="dayColumn" id="day3"></div>
        <div class="dayColumn" id="day4"></div>
        <div class="dayColumn" id="day5"></div>
        <div class="dayColumn" id="day6"></div>
        <div class="dayColumn" id="day7"></div>
    </div>

    <dialog id="itemAdd" class="addItem">
        <p class="str">add item to Baguette</p>
        <input id="name" type="text" placeholder="item name" autocomplete="off" autofocus>
        <input id="customer" type="text" placeholder="customer name" autocomplete="off">
        <div class="addItemFlex">
            <p>time and date for item <i>delivery</i></p>
            <input id="time" type="time" step="60" autocomplete="off">
            <input id="date" type="date" autocomplete="off">
        </div>
        <div class="addItemFlex">
            <p>date for this task's <i>location on dashboard</i></p>
            <input id="task" type="date" autocomplete="off">
        </div>
        <select id="paid" autocomplete="off">
            <option value="default" disabled selected hidden>payment status</option>
            <option value="true">item was paid</option>
            <option value="false">item is unpaid and will be paid</option>
            <option value="true">item is free and marked as paid on Baguette dashboard</option>
        </select>
        <select id="stage" autocomplete="off" onchange="itemAddStage(this)">
            <option value="default" disabled selected hidden>stage of production</option>
            <option value="make and bake">make and bake</option>
            <option value="make">make</option>
            <option value="make and chill">make and chill</option>
            <option value="preheat oven">preheat oven</option>
            <option value="bake">bake</option>
            <option value="leave to cool">leave to cool</option>
            <option value="cool and decorate">cool and decorate</option>
            <option value="packaging">packaging</option>
            <option value="sourdough general prep">sourdough general prep</option>
            <option value="sourdough levain">sourdough levain</option>
            <option value="sourdough autolyse">sourdough autolyse</option>
            <option value="sourdough stretch and fold">sourdough stretch and fold</option>
            <option value="sourdough fermentation">sourdough fermentation</option>
            <option value="sourdough shape or proof">sourdough shape or proof</option>
            <option value="add poison">add poison</option>
            <option value="custom">custom...</option>
        </select>
        <textarea id="stageCustom" placeholder="describe this custom stage of production..." autocomplete="off" style="display: none;"></textarea>
        <div id="addItemColorCoding"></div>
        <select id="color" autocomplete="off">
            <option value="default" disabled selected hidden>item color-coding</option>
            <option value="yellow" id="addyellow">sunshine yellow</option>
            <option value="green" id="addgreen">green</option>
            <option value="teal" id="addteal">teal</option>
            <option value="purple" id="addpurple">lavender purple</option>
            <option value="blue" id="addblue">blue</option>
            <option value="red" id="addred">red</option>
            <option value="pink" id="addpink">bright fuschia pink</option>
            <option value="orange" id="addorange">orange for the oven</option>
        </select>
        <textarea id="other" placeholder="additional notes..." autocomplete="off"></textarea>
        <div class="addItemFlex">
            <button onclick="itemAddPressed()" style="flex: 2;">add item to Baguette</button>
            <button onclick="itemAddClose()" style="flex: 1;">cancel changes</button>
        </div>
    </dialog>

    <dialog id="itemEdit" class="addItem">
        <p class="str">edit an item</p>
        <input id="editName" type="text" placeholder="item name" autocomplete="off" autofocus>
        <input id="editCustomer" type="text" placeholder="customer name" autocomplete="off">
        <div class="addItemFlex">
            <p>time and date for item <i>delivery</i></p>
            <input id="editTime" type="time" step="60" autocomplete="off">
            <input id="editDate" type="date" autocomplete="off">
        </div>
        <div class="addItemFlex">
            <p>date for this task's <i>location on dashboard</i></p>
            <input id="editTask" type="date" autocomplete="off">
        </div>
        <select id="editPaid" autocomplete="off">
            <option value="default" disabled selected hidden>payment status</option>
            <option value="true">item was paid or item was free and marked as paid</option>
            <option value="false">item is unpaid and will be paid</option>
        </select>
        <select id="editStage" autocomplete="off" onchange="itemEditStage(this)">
            <option value="default" disabled selected hidden>stage of production</option>
            <option value="make and bake">make and bake</option>
            <option value="make">make</option>
            <option value="make and chill">make and chill</option>
            <option value="preheat oven">preheat oven</option>
            <option value="bake">bake</option>
            <option value="leave to cool">leave to cool</option>
            <option value="cool and decorate">cool and decorate</option>
            <option value="packaging">packaging</option>
            <option value="sourdough general prep">sourdough general prep</option>
            <option value="sourdough levain">sourdough levain</option>
            <option value="sourdough autolyse">sourdough autolyse</option>
            <option value="sourdough stretch and fold">sourdough stretch and fold</option>
            <option value="sourdough fermentation">sourdough fermentation</option>
            <option value="sourdough shape or proof">sourdough shape or proof</option>
            <option value="add poison">add poison</option>
            <option value="custom">custom...</option>
        </select>
        <textarea id="editStageCustom" placeholder="describe this custom stage of production..." autocomplete="off" style="display: none;"></textarea>
        <div id="editItemColorCoding"></div>
        <select id="editColor" autocomplete="off">
            <option value="default" disabled selected hidden>item color-coding</option>
            <option value="yellow" id="edityellow">sunshine yellow</option>
            <option value="green" id="editgreen">green</option>
            <option value="teal" id="editteal">teal</option>
            <option value="purple" id="editpurple">lavender purple</option>
            <option value="blue" id="editblue">blue</option>
            <option value="red" id="editred">red</option>
            <option value="pink" id="editpink">bright fuschia pink</option>
            <option value="orange" id="editorange">orange for the oven</option>
        </select>
        <textarea id="editOther" placeholder="additional notes..." autocomplete="off"></textarea>
        <div class="addItemFlex" style="gap: min(13px, 3%); user-select: none;" onclick="itemEditCheck()">
            <img src="" id="editCheck"/>
            <p>item marked as complete</p>
        </div>
        <div class="addItemFlex">
            <button onclick="itemEditPressed()" style="flex: 2;">save changes to Baguette</button>
            <button onclick="itemEditDelete()" style="flex: 1;">delete item</button>
            <button onclick="itemEditClose()" style="flex: 1;">cancel changes</button>
        </div>
        <p style="display: none;" id="editHold">this temporarily holds information, like the item id</p>
    </dialog>

    <dialog id="accountDetails" style="position: relative;">
        <p class="str" tabindex="-1" autofocus>your account and team info</p>
        <div id="accountDetailsInfo">
            <p>welcome! your account uses the <span class="str">guest plan</span>. your saved clouddata may be overrided by other guests or deleted by the developer at any time; this plan is built for the sole purpose of testing Baguette as a "demo", not for commercial purposes.</p>
            <p>when testing out Baguette, please remember that your theoretical bakery item names, made-up customer names, and delivery times are accessible to all other guests until the data is deleted by the developer. additionally, please keep everything <span class="str">kid-friendly</span>. if you wouldn't say it to a ten-year-old, then don't say it here. failure to follow these rules could result in a ban from Baguette's demo guest plan, along with a refusal to consider providing you with any of our premium services.</p>
        </div>
        <div class="mainHeaderButtonsContainer" style="float: none; position: absolute; bottom: 13px; right: 13px;">
            <button onclick="accountDetailsRequestDeletion()" class="mainHeaderButtons mainHeaderLess buttonsColorLess">request data deletion</button>
            <button onclick="window.location.href = '/privacy';" class="mainHeaderButtons mainHeaderLess">privacy policy</button>
            <button onclick="accountDetailsSave(this); userSave();" class="mainHeaderButtons mainHeaderLess buttonsForeground" id="accountDetailsSave">save data to cloud</button>
            <button onclick="accountDetailsClose()" class="mainHeaderButtons">return to Baguette</button>
        </div>
    </dialog>

    <dialog id="clouddataFetch">
        <p class="str" tabindex="-1" autofocus>fetch and sync clouddata</p>
        <p>due to browser restrictions, we are currently unable to check for incoming clouddata when Baguette loads, which could cause syncing errors if another team member edits your clouddata. to stop showing this warning and stop showing requests for manual fetching, <span class="str">please open your browser settings and give Baguette specific permission to open pop-ups</span>.</p>
        <div class="div class="mainHeaderButtonsContainer" style="float: none; position: absolute; bottom: 13px; right: 13px; display: flex;">
            <button onclick="this.parentNode.parentNode.close()" class="mainHeaderButtons mainHeaderLess" style="width: auto;">keep my local data and close this warning</button>
            <button onclick="clouddataFetchGo(this)" class="mainHeaderButtons" style="width: auto;">fetch incoming clouddata</button>
        </div>
    </dialog>

    <dialog id="screenWarning">
        <p class="str" tabindex="-1" autofocus>warning</p>
        <p>your screen width is small and may not work well with Baguette. if possible, please rotate your device to a landscape orientation. you will not see this warning again.</p>
        <button onclick="this.parentNode.close()">okay</button>
    </dialog>
`;

/* info for how making changes to the dashboard works
first you must save all changes to globalthis.temp
then you must run updateLocalStorage() to update localStorage.temp to match globalThis.temp
then you could run uiLoginSetup() to update the dashboard visually
then you must run saveNowButton(1) to turn on the button to let users save to the cloud */

const d = new Date();
const currentYear = d.getFullYear().toString();
const currentMonth = d.getMonth().toString();
const currentDay = d.getDate().toString();
globalThis.unsaved = 0;

window.addEventListener("load", function() {
    if (!window.localStorage.getItem("temp")) {
        document.getElementById("contentMain").innerHTML = contentLoggedOut;
        document.getElementById("contentMain").style.width = "70vw";
        globalThis.temp = {};
        return;
    }
    if (window.location.href === "https://baguette.katanya.dev/" || window.location.href === "https://baguette.katanya.dev") {
        const popupsAllowed = testPopups();
        if (popupsAllowed) {
            clouddataLogin();
        } else {
            clouddataLoginComplete();
            document.getElementById("clouddataFetch").showModal();
        }
    } else clouddataLoginComplete();
});
window.addEventListener("beforeunload", (event) => {
    //if (globalThis.confirmLogout || (!(globalThis.confirmLogout === undefined))) window.location.reload();
    if (globalThis.unsaved) {
        event.preventDefault();
        let legacyMessage = "Are you sure you want to leave Baguette? The changes you made won't be saved."
        event.returnValue = legacyMessage;
        return legacyMessage;
    }
});

function clouddataLoginComplete() {
    globalThis.temp = window.localStorage.getItem("temp");
    if (typeof globalThis.temp === "string") globalThis.temp = JSON.parse(globalThis.temp);
    uiLoginSetup();
    let info = window.localStorage.getItem("info");
    if ((!info) || (info === undefined) || (info === null) || (info == "{}") || (info == {})) {
        if (!(window.localStorage.getItem("welcome"))) {
            document.getElementById("accountDetails").showModal();
            window.localStorage.setItem("welcome", 1);
        }
    }
    if (window.innerWidth < 720) {
        if (!(window.localStorage.getItem("screenWarning"))) {
            document.getElementById("screenWarning").showModal();
            window.localStorage.setItem("screenWarning", 1);
        }
    }
}
function clouddataLogin() {
    userLogin();
    //uiLoginSetup();
}
function clouddataLogout() {
    globalThis.confirmLogout = window.confirm("are you sure you want to log out? unsaved changes will be permanently lost.");
    if (!confirmLogout) {
        return;
    }
    globalThis.unsaved = false;
    window.localStorage.removeItem("temp");
    window.localStorage.removeItem("sha");
    window.localStorage.removeItem("etag");
    window.localStorage.removeItem("info");
    document.getElementById("contentMain").innerHTML = contentLoggedOut;
    document.getElementById("contentMain").style.width = "70vw";
    //window.location.reload();
}
function clouddataFetchGo(thisElement) {
    thisElement.innerText = "please wait...";
    clouddataLogin();
    thisElement.parentNode.parentNode.close();
}

function saveNowButton(save) { // 1 for save, 0 for saved, changes the appearnace of the button and doesn't actually save anything
    const button = document.getElementById("saveNowButton");
    if (save === 1) {
        button.style.color = "var(--colorForeground)";
        button.style.pointerEvents = "auto";
        button.innerText = "save now";
        button.setAttribute("onclick", "userSave(); buttonColor(this);");
        globalThis.unsaved = 1;
    } else if (save === 0) {
        button.style.color = "color-mix(in oklab, #00000000 50%, var(--colorForeground))";
        button.style.pointerEvents = "none";
        button.innerText = "saved to cloud";
        button.removeAttribute("onclick");
        globalThis.unsaved = 0;
    } else {
        console.error(`function saveNowButton has wrong parameter: ${save}`);
    }
    //console.log("saveNowButton triggered");
}
function buttonColor(thisElement) {
    thisElement.style.color = "var(--colorAccent)";
    thisElement.innerText = "saving...";
}
function uiLoginSetup() {
    document.getElementById("contentMain").innerHTML = contentLoggedIn;
    document.getElementById("contentMain").style.width = "100%";
    dayHeaders();
    const thisYear = globalThis.temp[currentYear];
    const thisMonth = globalThis.temp[currentMonth];
    var daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (currentYear % 4 === 0) daysInMonth[1] = 29;
    const array = getDaysThisWeek(daysInMonth);
    //console.log(array);
    for (let i = 0; i < 7; i++) {
        let current = array[i]; //the day's object of items
        if (current === undefined) {
            //console.log(`skipping ${i}`);
            continue;
        }
        let keys = Object.keys(current); //all keys for all items in this day
        let length = keys.length; //amount of items in this day
        //console.log(current);
        for (let i2 = 0; i2 < length; i2++) {
            let curData = (Object.keys(current))[i2];
            curData = current[curData];
            //console.log(curData);
            addItem(i+1, curData);
        }
    }
    if (window.localStorage.getItem("info")) {
        globalThis.info = window.localStorage.getItem("info");
        globalThis.info = JSON.parse(globalThis.info);
        colorCoding(globalThis.info);
        accountDetailsSetup(globalThis.info);
    }
}
function getDaysThisWeek(daysInMonth) { // returns an array of the week's days and their content
    daysInMonth = daysInMonth[currentMonth];
    let end = Number(currentDay) + 6; // becuz if today is the 11th, then 11+6=17, and we display days 11-17, inclusive.
    const array = new Array(); //such a creative array name...
    if (!(end > daysInMonth)) {
        //all days displayed are in current month
        for (let i = 0; i < 7; i++) {
            let day = Number(currentDay);
            day = day + i;
            let cur = globalThis.temp[currentYear] || {};
            cur = cur[currentMonth] || {};
            if (cur === undefined) return array;
            cur = cur[day];
            if (cur === undefined) {
                array.push(undefined);
            } else {
                array.push(cur);
            }
            document.getElementById(`day${i+1}`).dataset.tempId = `${currentYear} ${String(currentMonth).padStart(2, "0")} ${String(day).padStart(2, "0")}`; //don't delete those spaces
        }
        return array;
    } else { //oh no, this week includes two months!
        const firstMonth = (daysInMonth - currentDay) + 1; //days in first month that will be "fetched"
        const secondMonth = end - daysInMonth + 1; //days in second month that will be "fetched"
        //console.log(firstMonth);console.log(secondMonth);
        //this sets up data for the first month
        for (let i = 0; i < firstMonth; i++) {
            let day = Number(currentDay);
            day = day + i; //the day being tracked for this i
            document.getElementById(`day${i+1}`).dataset.tempId = `${currentYear} ${String(currentMonth).padStart(2, "0")} ${String(day).padStart(2, "0")}`; //don't delete those spaces, this adds custom attribute with identifier for referring back to temp later
            if (typeof globalThis.temp === "string") {
                for (globalThis.temp; typeof globalThis.temp === "string";) {
                    globalThis.temp = JSON.parse(globalThis.temp);
                }
            }
            if ((!(globalThis.temp[currentYear])) || globalThis.temp[currentYear] === undefined) {
                globalThis.temp[currentYear] = {};
            }
            let cur = globalThis.temp[currentYear][currentMonth] || {};
            if (cur === undefined) {
                array.push(undefined);
                continue; //cancels rest of loop for the turn and goes to next i
            }
            cur = cur[day];
            if (cur === undefined) {
                array.push(undefined);
            } else {
                array.push(cur);
            }
        }
        //ok, now we must check if the next month is January and change the year
        if (currentMonth === "11") {
            var newYear = (Number(currentYear)) + 1;
        } else {
            var newYear = currentYear;
        }
        if (newYear === currentYear) {
            var month = (Number(currentMonth)) + 1;
        } else {
            var month = 0;
        }
        //this sets up data for the second month
        for (let i = 0; i < (secondMonth - 1); i++) {
            //so here, you would get the first day, then the second, then the third, and keep going, until you get the secondMonth variable's day, then you stop. like.. get the i+1 day?
            let day = i + 1;
            let cur = globalThis.temp[newYear] || undefined;
            if (!(cur == undefined)) cur = cur[month] || undefined;
            if (cur === undefined) {
                array.push(undefined);
                document.getElementById(`day${array.length}`).dataset.tempId = `${newYear} ${String(month).padStart(2, "0")} ${String(day).padStart(2, "0")}`; //don't delete those spaces, this adds custom attribute with identifier for referring back to temp later
                continue;
            }
            cur = cur[day];
            if (cur === undefined) {
                array.push(undefined);
            } else {
                array.push(cur);
            }
            document.getElementById(`day${array.length}`).dataset.tempId = `${newYear} ${String(month).padStart(2, "0")} ${String(day).padStart(2, "0")}`; //don't delete those spaces, this adds custom attribute with identifier for referring back to temp later
        }
        return array; //I hope this works...
    }
}
function dayHeaders() {
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const today = d.getDay();
    //console.log(today);
    for (let i = 0; i < 7; i++) {
        var day = today + i;
        if (day > 6) {
            var day = day - 7;
        }
        var day = daysOfWeek[day];
        let cur = document.createElement("p");
        cur.className = "dayHeaders";
        cur.innerText = day;
        document.getElementById(`day${i+1}`).appendChild(cur);
    }
}
function colorCoding(data) { // pass the entire received thing as the data, not just the colors object
    //make the footer at the bottom of dashboard
    if (typeof data === "string") var data = JSON.parse(data);
    const dataColors = data.colors;
    if ((!dataColors) || dataColors === undefined) return;
    const divColors = document.createElement("p");
    const yellow = colorSpan("yellow", dataColors);
    const green = colorSpan("green", dataColors);
    const teal = colorSpan("teal", dataColors);
    const purple = colorSpan("purple", dataColors);
    const blue = colorSpan("blue", dataColors);
    const red = colorSpan("red", dataColors);
    const pink = colorSpan("pink", dataColors);
    const orange = colorSpan("orange", dataColors);
    divColors.appendChild(yellow);
    //console.log(divColors);
    divColors.appendChild(green);
    divColors.appendChild(teal);
    divColors.appendChild(purple);
    divColors.appendChild(blue);
    divColors.appendChild(red);
    divColors.appendChild(pink);
    divColors.appendChild(orange);
    document.getElementById("colorCoding").appendChild(divColors);
    //make a similar footer thing but on dialogs, depreated
    /*const addItem = divColors.cloneNode(true);
    const editItem = divColors.cloneNode(true);
    document.getElementById("addItemColorCoding").appendChild(addItem);
    document.getElementById("editItemColorCoding").appendChild(editItem);*/
    //add color captions to selections in dialog
    const ea = Object.keys(dataColors);
    for (let i = 0; i < ea.length; i++) {
        let cur = ea[i];
        let content = document.getElementById(`add${cur}`).textContent;
        let identify = dataColors[cur];
        identify = identify.toUpperCase();
        document.getElementById(`add${cur}`).textContent = `${identify} - ${content}`;
        document.getElementById(`edit${cur}`).textContent = `${identify} - ${content}`;
    }
}
function colorSpan(color, data) {
    const colors = {
        pink:"#ff33dd",
        purple:"#bf96ca",
        teal:"#8bd5cd",
        yellow:"#ffd000",
        green:"#98c28a",
        blue:"#140094",
        red:"#d30000",
        orange:"#ff7700"
    };
    const cur = document.createElement("span");
    cur.className = `color${color}`;
    cur.innerText = data[color];
    cur.innerText = data[color] + "⠀⠀⠀"
    return cur;
}

function itemMove(thisElement, after, cont) {
    const before = cont.children[after];
    cont.insertBefore(thisElement, before);
}
function itemMoveUp(thisElement) {
    //move the item on the dashboard
    const parent = thisElement.parentNode; //thisElement is the item itself, so this becomes the day's column
    const thisIndex = Array.prototype.indexOf.call(parent.children, thisElement);
    const after = thisIndex - 1;
    if (after === 0) return; //so that item can't be moved above the day header
    itemMove(thisElement, after, parent);
    //move the item in the JSON data
    let tempId = parent.dataset.tempId;
    tempId = tempId.toString();
    const year = tempId.at(0).toString() + tempId.at(1).toString() + tempId.at(2).toString() + tempId.at(3).toString();
    const month = String(Number( tempId.at(5).toString() + tempId.at(6).toString() ));
    const day = String(Number( tempId.at(8).toString() + tempId.at(9).toString() ));
    //console.log(year);console.log(month);console.log(day);
    let entries = globalThis.temp[year][month][day];
    entries = Object.entries(entries);
    let cur = globalThis.temp[year][month][day][thisElement.id];
    entries.splice((after - 1), 0, [thisElement.id, cur]);
    entries.splice(thisIndex, 1);
    //console.log(entries);
    globalThis.temp[year][month][day] = Object.fromEntries(entries);
    updateLocalStorage();
    saveNowButton(1);
}
function itemMoveDown(thisElement) {
    //move the item on the dashboard
    const parent = thisElement.parentNode;
    const thisIndex = Array.prototype.indexOf.call(parent.children, thisElement);
    var after = thisIndex + 2;
    if (after > parent.childElementCount) return; //so that item cannot be moved above day header
    itemMove(thisElement, after, parent);
    //move the item in the JSON data
    let tempId = parent.dataset.tempId;
    tempId = tempId.toString();
    const year = tempId.at(0).toString() + tempId.at(1).toString() + tempId.at(2).toString() + tempId.at(3).toString();
    const month = String(Number( tempId.at(5).toString() + tempId.at(6).toString() ));
    const day = String(Number( tempId.at(8).toString() + tempId.at(9).toString() ));
    //console.log(year);console.log(month);console.log(day);
    let entries = globalThis.temp[year][month][day];
    entries = Object.entries(entries);
    let cur = globalThis.temp[year][month][day][thisElement.id];
    entries.splice((thisIndex - 1), 1);
    entries.splice(thisIndex, 0, [thisElement.id, cur]);
    //console.log(entries);
    globalThis.temp[year][month][day] = Object.fromEntries(entries);
    updateLocalStorage();
    saveNowButton(1);
}
async function itemComplete(thisElement) {
    if (thisElement.getAttribute("src") == "/indexfiles/true.svg") return;

    var daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (currentYear % 4 === 0) daysInMonth[1] = 29;
    var daysInMonth = daysInMonth[currentMonth]; //days in current month

    const id = thisElement.parentNode.parentNode.id;
    var day = thisElement.parentNode.parentNode.parentNode.id;
    var day = day.toString();
    var day = day.at(-1);
    var day = Number(day); //day of the week and column number, not the actual day
    var day = (day - 1) + Number(currentDay); //now it's the actual day

    if (day > daysInMonth) { //this item is part of next month
        var month = Number(currentMonth);
        var month = month + 1;
        var month = month.toString();
        if (currentMonth === "11") { //next month is next year
            var year = Number(currentYear);
            var year = year + 1;
            var year = year.toString();
        } else {
            var year = currentYear;
        }
        var day = day - daysInMonth;
    } else {
        var month = currentMonth;
        var year = currentYear;
    }
    var day = day.toString();
    //console.log(year);console.log(month);console.log(day);
    const item = globalThis.temp[year][month][day][id]["name"];
    const confirm = window.confirm(`You are about to mark ${item} as complete. Press cancel if ${item} has not been completed.`);
    if (!confirm) return;
    thisElement.src = "/indexfiles/true.svg";
    globalThis.temp[year][month][day][id]["check"] = true;
    updateLocalStorage();
    saveNowButton(1);
    //console.log(json);
    var color = window.getComputedStyle(thisElement);
    var color = color.getPropertyValue("--color");
    document.getElementById(id).style.setProperty("--color", `color-mix(in oklab, #00000000 75%, ${color})`);
}

function addItem(column, data) { //actually adds the items
    const colors = {
        pink:"#ff33dd",
        purple:"#bf96ca",
        teal:"#8bd5cd",
        yellow:"#ffd000",
        green:"#98c28a",
        blue:"#140094",
        red:"#d30000",
        orange:"#ff7700"
    };
    if (!column || !data) {
        console.error("no data given to addItem function");
        return;
    }
    column = String(column);
    const clmn = document.getElementById(`day${column}`);
    const thisItem = document.createElement("div");
    thisItem.className = "dayItem";
    thisItem.id = data.id;
    thisItem.style.setProperty("--color", colors[data.color]);

    const dayBar = document.createElement("div");
    dayBar.className = "dayBar";
    const check = document.createElement("img");
    check.src = `/indexfiles/${data.check}.svg`;
    check.setAttribute("onclick", "itemComplete(this)");
    const up = document.createElement("button");
    up.setAttribute("onclick", "itemMoveUp(this.parentNode.parentNode)");
    up.innerText = "^";
    const down = document.createElement("button");
    down.setAttribute("onclick", "itemMoveDown(this.parentNode.parentNode)");
    down.innerText = "v";
    const edit = document.createElement("img");
    edit.src = "/indexfiles/edit.svg";
    edit.setAttribute("onclick", "itemEditOpen(this.parentNode.parentNode)");
    dayBar.appendChild(check);
    dayBar.appendChild(up);
    dayBar.appendChild(down);
    dayBar.appendChild(edit);

    const dayInfo = document.createElement("div");
    dayInfo.className = "dayInfo";
    const name = document.createElement("p");
    name.className = "str";
    name.innerText = data.name;
    const next = document.createElement("p");
    const customer = document.createElement("span");
    customer.innerText = data.customer;
    var paid = document.createElement("span");
    if (data.paid) {
        paid.innerText = "paid";
    } else {
        paid.innerText = "unpaid";
    }
    next.appendChild(customer);
    next.innerHTML = next.innerHTML + "<br>";
    next.appendChild(paid);
    const delivery = document.createElement("p");
    delivery.className = "str";
    if (String(data.minute).length == 1) {
        var minute = "0" + String(data.minute);
    } else {
        var minute = String(data.minute);
    }
    delivery.innerText = `delivery ${data.hour}\:${minute} ${data.clock.toUpperCase()} on ${data.month}/${data.day}`;
    const stage = document.createElement("p");
    stage.innerText = data.stage;
    if ((!(data.other == "")) && (!(data.other == null)) && (!(data.other == undefined))) {
        var other = document.createElement("p");
        other.innerText = data.other;
        other.className = "str";
    }
    dayInfo.appendChild(document.createElement("br"));
    dayInfo.appendChild(name);
    dayInfo.appendChild(next);
    dayInfo.appendChild(delivery);
    dayInfo.appendChild(stage);
    if (other) dayInfo.appendChild(other);

    thisItem.appendChild(dayBar);
    thisItem.appendChild(dayInfo);
    clmn.appendChild(thisItem);

    if (data.check === true) {
        var color = window.getComputedStyle(thisItem);
        var color = color.getPropertyValue("--color");
        thisItem.style.setProperty("--color", `color-mix(in oklab, #00000000 75%, ${color})`);
    }
}

function itemAddOpen() { //opens itemAdd dialog
    document.getElementById("itemAdd").showModal();
}
function itemAddClose() { //closes itemAdd dialog
    document.getElementById("itemAdd").close();
}
function itemAddPressed() { //grabs data from itemAdd dialog then runs addItem()
    //grab data from the dialog
    const value = (id) => document.getElementById(id).value;
    const name = value("name");
    const customer = value("customer");
    const time = value("time");
    const date = value("date");
    var paid = value("paid");
    var stage = value("stage");
    if (stage === "custom") var stage = value("stageCustom");
    const color = value("color");
    const other = value("other");
    const task = value("task");
    //check for empty values
    const focus = (id) => document.getElementById(id).focus();
    if (name === "") { focus("name"); alert("please add item name"); return; };
    if (customer === "") { focus("customer"); alert("please add customer name"); return; };
    if (time === "") { focus("time"); alert("please add item delivery time"); return; };
    if (date === "") { focus("date"); alert("please add item due date"); return; };
    if (paid === "default") { focus("paid"); alert("please add item payment status"); return; };
    if (stage === "default") { focus("stage"); alert("please add item production stage"); return; };
    if (stage === "") { focus("stageCustom"); alert("please add the description for custom production stage"); return; };
    if (color === "default") { focus("color"); alert("please add item color-coding"); return; };
    if (task === "") { focus("task"); alert("please add item position on dashboard"); return; }
    // check for use of the word "constructor" or "__proto__" or "prototype"
    const allInputs = `${name} ${customer} ${time} ${date} ${paid} ${stage} ${color} ${task} ${other}`;
    if (allInputs.includes("constructor") || allInputs.includes("__proto__") || allInputs.includes("prototype")) {
        if (allInputs.includes("constructor")) {
            alert("sorry, but the word \"constructor\" cannot be used. please find a synonym.");
            return;
        }
        if (allInputs.includes("__proto__")) {
            alert("sorry, but the phrase \"__proto__\" cannot be used. please find a synonym.");
            return;
        }
        if (allInputs.includes("prototype")) {
            alert("sorry, but the word \"prototype\" cannot be used. please find a synonym.");
            return;
        }
    }
    // check for not-allowed symbols
    const btoaNotAllowed = !/^[\x20-\x7e\r\n\t]*$/.test(allInputs);
    if (btoaNotAllowed) {
        alert("it looks like an invalid special character has been used. please do not use invalid special characters.");
        return;
    }
    //convert some data into the format required
    var paid = JSON.parse(paid);
    var hour = time.at(0).toString() + time.at(1).toString();
    if ((hour - 12) > 0) {
        var hour = hour - 12;
        var clock = "pm";
    } else if (hour == 12) {
        var hour = 12;
        var clock = "pm";
    } else var clock = "am";
    var hour = Number(hour);
    const minute = Number( time.at(3).toString() + time.at(4).toString() );
    const year = date.at(0).toString() + date.at(1).toString() + date.at(2).toString() + date.at(3).toString();
    const month = String(Number( date.at(5).toString() + date.at(6).toString() ));
    const day = String(Number( date.at(8).toString() + date.at(9).toString() ));
    //convert data into a JSON object
    var itemId = Math.random().toString(36).substring(2);
    let temp = globalThis.temp;
    temp = JSON.stringify(temp);
    if (!(temp === undefined)) {
            while (temp.includes(itemId) || itemId === 0 || itemId === "0") {
            var itemId = Math.random().toString(36).substring(2);
        }
    }
    console.groupCollapsed(`logs for item ${itemId}`);
    console.log(`this item's id is: ${itemId}`);
    var object = {}; //yupperpoodles, such a creative object name
    object.name = name;
    object.customer = customer;
    object.hour = Number(hour);
    object.minute = Number(minute);
    object.clock = clock;
    object.month = Number(month);
    object.day = Number(day);
    object.paid = paid;
    object.stage = stage;
    object.check = false; //becuz if you're adding the item it shouldn't be completed yet
    object.color = color;
    object.other = other;
    object.id = itemId;
    console.log(object);
    //figger out where on the dashboard this item goes
    const taskYear = task.at(0).toString() + task.at(1).toString() + task.at(2).toString() + task.at(3).toString();
    var taskMonth = Number( task.at(5).toString() + task.at(6).toString() );
    var taskMonth = taskMonth - 1; //becuz months are zero-indexed
    var taskMonth = String(taskMonth);
    const taskDay = String(Number( task.at(8).toString() + task.at(9).toString() ));
    console.group(`item position on dashboard:`);
    console.log(taskYear);
    console.log(taskMonth);
    console.log(taskDay);
    console.groupEnd();
    console.groupEnd();
    //add item to dashboard and globalThis.temp
    globalThis.temp[taskYear] = globalThis.temp[taskYear] || {};
    globalThis.temp[taskYear][taskMonth] = globalThis.temp[taskYear][taskMonth] || {};
    globalThis.temp[taskYear][taskMonth][taskDay] = globalThis.temp[taskYear][taskMonth][taskDay] || {};
    globalThis.temp[taskYear][taskMonth][taskDay][itemId] = object;
    updateLocalStorage();
    uiLoginSetup();
    saveNowButton(1);
}
function itemAddStage(thisElement) {
    if (thisElement.value === "custom") {
        document.getElementById("stageCustom").style.display = "block";
    } else {
        document.getElementById("stageCustom").style.display = "none";
    }
}
function itemEditOpen(thisItem) {
    //grab the item's data
    let tempId = thisItem.parentNode.dataset.tempId;
    tempId = tempId.toString();
    const year = tempId.at(0).toString() + tempId.at(1).toString() + tempId.at(2).toString() + tempId.at(3).toString();
    const month = String(Number( tempId.at(5).toString() + tempId.at(6).toString() ));
    if (month.at(6) == " ") {
        var day = String(Number( tempId.at(7).toString() + tempId.at(8).toString() ));
        if (day === undefined) {
            var day = tempId.at(7);
        }
    } else {
        var day = String(Number( tempId.at(8).toString() + tempId.at(9).toString() ));
    }
    const content = globalThis.temp[year][month][day][thisItem.id];
    //console.log(content);
    //match the data to variables
    const name = content["name"];
    const customer = content["customer"];
    if (content["clock"] === "am") {
        var time = String(content["hour"]).padStart(2, "0") + ":" + String(content["minute"]).padStart(2, "0");
    } else if (content["clock"] === "pm") {
        var time = String( (content["hour"]) + 12) + ":" + String(content["minute"]).padStart(2, "0");
    }
    const date = `9999-${String(content["month"]).padStart(2, "0")}-${String(content["day"]).padStart(2, "0")}`;
    var paid = content["paid"];
    const customStages = [
        "make and bake",
        "make",
        "bake",
        "make and chill",
        "preheat oven",
        "bake",
        "leave to cool",
        "cool and decorate",
        "packaging",
        "sourdough general prep",
        "sourdough levain",
        "sourdough autolyse",
        "sourdough stretch and fold",
        "sourdough fermentation",
        "sourdough shape or proof",
        "add poison",
        "custom"
    ];
    var stage = content["stage"];
    if (!(customStages.includes(stage))) {
        document.getElementById("editStageCustom").style.display = "block";
        document.getElementById("editStageCustom").value = stage;
        var stage = "custom";
    }
    const color = content["color"];
    const other = content["other"];
    const task = `${year}-${String(Number(month)+1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const check = content["check"];
    //console.log(name);console.log(customer);console.log(time);console.log(date);console.log(paid);console.log(stage);console.log(color);console.log(other);console.log(task);console.log(check);
    //use the data to pre-fill the modal with the item's current settings
    const newValue = (id, newValue) => document.getElementById(id).value = newValue;
    newValue("editName", name);
    newValue("editCustomer", customer);
    newValue("editTime", time);
    newValue("editDate", date);
    newValue("editTask", task);
    newValue("editPaid", paid);
    newValue("editStage", stage);
    newValue("editColor", color);
    newValue("editOther", other);
    document.getElementById("editCheck").src = `/indexfiles/${check}.svg`;
    //store some data in an invisible element for later referencing
    const editHold = document.getElementById("editHold");
    editHold.dataset.id = content["id"];
    editHold.dataset.column = thisItem.parentNode.id.at(-1);
    editHold.innerText = JSON.stringify(content);
    editHold.dataset.year = year;
    editHold.dataset.month = month;
    editHold.dataset.day = day;
    //show the edit dialog
    document.getElementById("itemEdit").showModal();
}
function itemEditClose() {
    document.getElementById("itemEdit").close();
    /* const editHold = document.getElementById("editHold");
    const data = JSON.parse(editHold.innerText);
    const column = editHold.dataset.column;
    //addItem(column, data);
    const year = editHold.dataset.year;
    const month = editHold.dataset.month;
    const day = editHold.dataset.day;
    const id = editHold.dataset.id;
    globalThis.temp[year][month][day][id] = data;
    updateLocalStorage(); */
}
function itemEditCheck(thisElement = document.getElementById("editCheck")) {
    if (thisElement.src.includes("true")) {
        thisElement.src = "/indexfiles/false.svg";
    } else if (thisElement.src.includes("false")) {
        thisElement.src = "/indexfiles/true.svg";
    }
}
function itemEditPressed() {
    //grab data from the dialog
    const value = (id) => document.getElementById(`edit${id}`).value;
    const name = value("Name");
    const customer = value("Customer");
    const time = value("Time");
    const date = value("Date");
    var paid = value("Paid");
    var stage = value("Stage");
    if (stage === "custom") var stage = value("StageCustom");
    const color = value("Color");
    const other = value("Other");
    const task = value("Task");
    if (document.getElementById("editCheck").src.includes("true")) var check = true;
    if (document.getElementById("editCheck").src.includes("false")) var check = false;
    //check for empty values
    const focus = (id) => document.getElementById(`edit${id}`).focus();
    if (name === "") { focus("Name"); alert("please add item name"); return; };
    if (customer === "") { focus("Customer"); alert("please add customer name"); return; };
    if (time === "") { focus("Time"); alert("please add item delivery time"); return; };
    if (date === "") { focus("Date"); alert("please add item due date"); return; };
    if (paid === "default") { focus("Paid"); alert("please add item payment status"); return; };
    if (stage === "default") { focus("Stage"); alert("please add item production stage"); return; };
    if (stage === "") { focus("StageCustom"); alert("please add the description for custom production stage"); return; };
    if (color === "default") { focus("Color"); alert("please add item color-coding"); return; };
    if (task === "") { focus("Task"); alert("please add item position on dashboard"); return; }
    // check for use of the word "constructor" or "__proto__" or "prototype"
    const allInputs = `${name} ${customer} ${time} ${date} ${paid} ${stage} ${color} ${task} ${other}`;
    if (allInputs.includes("constructor") || allInputs.includes("__proto__") || allInputs.includes("prototype")) {
        if (allInputs.includes("constructor")) {
            alert("sorry, but the word \"constructor\" cannot be used. please find a synonym.");
            return;
        }
        if (allInputs.includes("__proto__")) {
            alert("sorry, but the phrase \"__proto__\" cannot be used. please find a synonym.");
            return;
        }
        if (allInputs.includes("prototype")) {
            alert("sorry, but the word \"prototype\" cannot be used. please find a synonym.");
            return;
        }
    }
    // check for not-allowed symbols
    const btoaNotAllowed = !/^[\x20-\x7e\r\n\t]*$/.test(allInputs);
    if (btoaNotAllowed) {
        alert("it looks like an invalid special character has been used. please do not use invalid special characters.");
        return;
    }
    //convert some data into the format required
    var paid = JSON.parse(paid);
    var hour = time.at(0).toString() + time.at(1).toString();
    if ((hour - 12) > 0) {
        var hour = hour - 12;
        var clock = "pm";
    } else if (hour == 12) {
        var hour = 12;
        var clock = "pm";
    } else var clock = "am";
    var hour = Number(hour);
    const minute = Number( time.at(3).toString() + time.at(4).toString() );
    const year = date.at(0).toString() + date.at(1).toString() + date.at(2).toString() + date.at(3).toString();
    const month = String(Number( date.at(5).toString() + date.at(6).toString() ));
    const day = String(Number( date.at(8).toString() + date.at(9).toString() ));
    //convert data into a JSON object
    const itemId = document.getElementById("editHold").dataset.id;
    console.groupCollapsed(`logs for item ${itemId}`);
    console.log(`this item's id is: ${itemId}`);
    var object = {}; //yupperpoodles, such a creative object name
    object.name = name;
    object.customer = customer;
    object.hour = Number(hour);
    object.minute = Number(minute);
    object.clock = clock;
    object.month = Number(month);
    object.day = Number(day);
    object.paid = paid;
    object.stage = stage;
    object.check = check;
    object.color = color;
    object.other = other;
    object.id = itemId;
    console.log(object);
    //figger out where on the dashboard this item goes
    const taskYear = task.at(0).toString() + task.at(1).toString() + task.at(2).toString() + task.at(3).toString();
    var taskMonth = Number( task.at(5).toString() + task.at(6).toString() );
    var taskMonth = taskMonth - 1; //becuz months are zero-indexed
    var taskMonth = String(taskMonth);
    const taskDay = String(Number( task.at(8).toString() + task.at(9).toString() ));
    console.group(`item position on dashboard:`);
    console.log(taskYear);
    console.log(taskMonth);
    console.log(taskDay);
    console.groupEnd();
    console.groupEnd();
    // check if the item was moved from one place on the dashboard to another, and if so, move (delete the previous) the item
    const prevStorage = document.getElementById("editHold");
    const prevYear = prevStorage.dataset.year;
    const prevMonth = prevStorage.dataset.month;
    const prevDay = prevStorage.dataset.day;
    const sameLocation = ( (String(taskYear) == String(prevYear)) && (String(taskMonth) == String(prevMonth)) && (String(taskDay) == String(prevDay)) );
    if (!sameLocation) delete globalThis.temp[prevYear][prevMonth][prevDay][itemId];
    //add item to globalThis.temp
    globalThis.temp[taskYear] = globalThis.temp[taskYear] || {};
    globalThis.temp[taskYear][taskMonth] = globalThis.temp[taskYear][taskMonth] || {};
    globalThis.temp[taskYear][taskMonth][taskDay] = globalThis.temp[taskYear][taskMonth][taskDay] || {};
    globalThis.temp[taskYear][taskMonth][taskDay][itemId] = object;
    updateLocalStorage();
    uiLoginSetup();
    saveNowButton(1);
}
function itemEditStage(thisElement) {
    if (thisElement.value === "custom") {
        document.getElementById("editStageCustom").style.display = "block";
    } else {
        document.getElementById("editStageCustom").style.display = "none";
    }
}
function itemEditDelete() {
    const itemName = document.getElementById("editName").value;
    const confirm = window.confirm(`you are about to delete ${itemName} from your Baguette dashboard. press ok to confirm, or press CANCEL to cancel.`);
    if (!confirm) return;
    const info = document.getElementById("editHold");
    const itemId = info.dataset.id;
    const year = info.dataset.year;
    const month = info.dataset.month;
    const day = info.dataset.day;
    delete globalThis.temp[year][month][day][itemId];
    updateLocalStorage();
    uiLoginSetup();
    saveNowButton(1);
}

function updateLocalStorage(newData = globalThis.temp) {
    globalThis.temp = newData || globalThis.temp;
    let stringy = JSON.stringify(globalThis.temp);
    window.localStorage.setItem("temp", stringy);
}

function accountDetailsOpen() {
    document.getElementById("accountDetails").showModal();
}
function accountDetailsClose() {
    document.getElementById("accountDetails").close();
    document.getElementById("accountDetailsSave").innerText = "save data to cloud";
}
function accountDetailsSetup(data = {}) {
    if ((!data.info) || (data.info === undefined)) {
        return;
    }
    const intro = document.createElement("p");
    intro.innerText = "the following users are part of your team's premium plan and can view all of your clouddata for Baguette. additionally, Baguette's developer (kpoovakan) can access your team's clouddata.";
    document.getElementById("accountDetails").appendChild(intro);
    const info = data.info;
    document.getElementById("accountDetailsInfo").remove();
    const div = document.createElement("div");
    div.style.display = "flex";
    div.style.gap = "13px";
    const imgs = document.createElement("div");
    imgs.className = "accountDetailsImgs";
    for (let i = 0; i < info.length; i++) {
        let cur = document.createElement("img");
        cur.src = `https://github.com/${info[i]}.png`;
        imgs.appendChild(cur);
    }
    const names = document.createElement("div");
    names.className = "accountDetailsNames";
    for (let i = 0; i < info.length; i++) {
        let cur = document.createElement("p");
        cur.innerText = info[i];
        names.appendChild(cur);
    }
    div.appendChild(imgs);
    div.appendChild(names);
    document.getElementById("accountDetails").appendChild(div);
}
function accountDetailsRequestDeletion() {
    const confirm = window.confirm("you are about to DELETE ALL ACCOUNT DATA, for your account AND for everyone on your team or plan. this includes user info, item history, baking data, and more. this PERMANENTLY deletes ALL DATA for EVERYONE, both local data and CLOUDDATA. press ok to proceed, or press CANCEL to cancel.");
    if (!confirm) return;
    globalThis.temp = "{}";
    updateLocalStorage();
    userSave();
    alert("your data has been queued for deletion successfully. during this period of data retention, you may CONTACT THE DEVELOPER if this was an accident and you would like to restore your data.");
    window.location.reload();
}
function accountDetailsSave(thisElement) {
    thisElement.innerText = "saving...";
}

document.addEventListener("keydown", function(event) { //CTRL+S to save
    if (!(event.ctrlKey || event.metaKey)) return;
    if (!(window.localStorage.temp)) return;
    if (!(typeof globalThis.backendSave === undefined || globalThis.backendSave === undefined) && !(globalThis.backendSave.closed)) return;
    if (event.key.toLowerCase() === "s") {
        event.preventDefault();
        userSave();
    }
});
function testPopups() { //checks if allowed to open pop-ups without user interaction
    const testWindow = window.open("", "_blank", "width=1,height=1,left=314159,top=314159");
    if ((!testWindow) || testWindow.closed) {
        return false;
    } else {
        testWindow.close();
        return true;
    }
}