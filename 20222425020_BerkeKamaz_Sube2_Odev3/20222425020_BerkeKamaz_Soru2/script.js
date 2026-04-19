const veriler = [
    {
        kategori: "Because you watched Gupi",
        filmler: [
            {
                ad: "IF",
                resim: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
                etiket: "Recently Added"
            },
            {
                ad: "Migration",
                resim: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            },
            {
                ad: "Rafadan Tayfa Kapadokya",
                resim: "https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            }
        ]
    },
    {
        kategori: "Activating Hibernation Mode",
        filmler: [
            {
                ad: "The Magician",
                resim: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            },
            {
                ad: "Blacklist",
                resim: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            },
            {
                ad: "Peaky Blinders",
                resim: "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            }
        ]
    },
    {
        kategori: "30-Minute Laughs",
        filmler: [
            {
                ad: "Old Dog, New Tricks",
                resim: "https://images.unsplash.com/photo-1518085250887-2f903c200fee?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            },
            {
                ad: "MO",
                resim: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            },
            {
                ad: "Young Sheldon",
                resim: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            }
        ]
    },
    {
        kategori: "Only on Netflix",
        filmler: [
            {
                ad: "House of Guinness",
                resim: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            },
            {
                ad: "Chupa",
                resim: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            },
            {
                ad: "The Residence",
                resim: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            }
        ]
    },
    {
        kategori: "Because you watched The Decameron",
        filmler: [
            {
                ad: "Crap Happens",
                resim: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=80",
                etiket: "Recently Added"
            },
            {
                ad: "Joe's College Road Trip",
                resim: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
                etiket: "Recently Added"
            },
            {
                ad: "Paul",
                resim: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
                etiket: ""
            }
        ]
    }
];

const app = document.getElementById("app");

for (let i = 0; i < veriler.length; i++) {
    const kategoriDiv = document.createElement("div");
    kategoriDiv.className = "kategori";

    const kategoriBaslik = document.createElement("div");
    kategoriBaslik.className = "kategori-baslik";
    kategoriBaslik.textContent = veriler[i].kategori;

    const filmSatiri = document.createElement("div");
    filmSatiri.className = "film-satiri";

    for (let j = 0; j < veriler[i].filmler.length; j++) {
        const film = veriler[i].filmler[j];

        const filmKart = document.createElement("div");
        filmKart.className = "film-kart";

        const img = document.createElement("img");
        img.src = film.resim;
        img.alt = film.ad;

        filmKart.appendChild(img);

        if (film.etiket !== "") {
            const rozet = document.createElement("div");
            rozet.className = "rozet";
            rozet.textContent = film.etiket;
            filmKart.appendChild(rozet);
        }

        filmSatiri.appendChild(filmKart);
    }

    kategoriDiv.appendChild(kategoriBaslik);
    kategoriDiv.appendChild(filmSatiri);
    app.appendChild(kategoriDiv);
}