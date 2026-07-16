import { api } from "./api.js";

export class TagInput {

    constructor(containerId) {

        this.container =
            document.getElementById(containerId);

        this.tags = [];

        this.selected = [];

    }

    async init() {

        this.tags = await api.get("/api/tags");

        this.render();

    }

    render() {

        this.container.innerHTML = `

<div class="tag-input">

    <div class="tag-selected"></div>

    <input
        type="text"
        class="tag-text"
        placeholder="هشتگ اضافه کنید...">

    <div class="tag-list hidden"></div>

</div>

`;

        this.box =
            this.container.querySelector(".tag-selected");

        this.input =
            this.container.querySelector(".tag-text");

        this.list =
            this.container.querySelector(".tag-list");

        this.input.onkeyup = () => this.search();

    }

    search() {

        const value =
            this.input.value.trim().toLowerCase();

        this.list.innerHTML = "";

        if(value===""){

            this.list.classList.add("hidden");

            return;

        }

        this.list.classList.remove("hidden");

        const result =
            this.tags.filter(t=>

                t.title
                .toLowerCase()
                .includes(value)

            );

        result.forEach(t=>{

            const item =
                document.createElement("div");

            item.className="tag-item";

            item.innerText=t.title;

            item.onclick=()=>{

                this.add(t);

            };

            this.list.appendChild(item);

        });

        if(result.length===0){

            const item =
                document.createElement("div");

            item.className="tag-item-create";

            item.innerText=
                "+ ایجاد " + value;

            item.onclick=()=>{

                this.add({

                    id:0,

                    title:value

                });

            };

            this.list.appendChild(item);

        }

    }

    add(tag){

        if(
            this.selected.find(x=>x.title===tag.title)
        )
            return;

        this.selected.push(tag);

        this.draw();

        this.input.value="";

        this.list.classList.add("hidden");

    }

    draw(){

        this.box.innerHTML="";

        this.selected.forEach(tag=>{

            const chip =
                document.createElement("span");

            chip.className="tag-chip";

            chip.innerHTML=

                `${tag.title}
                <b data-id="${tag.title}">×</b>`;

            chip
                .querySelector("b")
                .onclick=()=>{

                    this.selected=
                        this.selected.filter(

                            x=>

                            x.title!==tag.title

                        );

                    this.draw();

                };

            this.box.appendChild(chip);

        });

    }

    values(){

        return this.selected.map(x=>x.title);

    }

}