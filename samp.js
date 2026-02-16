//
//Sedikit Informasi:
//tambahin global.location = 'id-location' global.domain = 'domain-panel' global.apikey = 'apikey-adp' global.capikey = 'apikey-akunpanel' global.eggsampwine = 'id-egg' dan global.egglinux = 'id-egg' di file config.js atau setting.js di bot kalian, atau tempat buat setting bot
//Dapszz.sendMessage - Dapszz sesuain sama sc kalian aja
//Dan juga settings id nests nya, cari aja /api/application/nests/5/eggs/ yang 5 ganti sesuai sama tempat id egg, id nests sama id egg beda ya ajg
// Created By: DapszNotDev
//___________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________
case "cpanelsampwine": {
    if (!isCreator && !isPremium) return m.reply(`Khusus Owner Dan Reseller`)
    let t = text.split(',');
    if (t.length < 5) return m.reply(`*Format salah!*

Penggunaan:
${prefix + command} user,nomer,ram,disk,cpu,slot
`)

    let username = t[0];
    let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
    let ram = t[2];
    let disk = t[3];
    let cpu = t[4];
    let slot = t[5] ? parseInt(t[5]) : 50;

    if (slot > 1000) return m.reply(`*Maksimal slot adalah 1000!*`);
    if (slot < 1) return m.reply(`*Minimal slot adalah 1!*`);

    let name = username
    let egg = `${eggsampwine}` // ID egg SA-MP Windows
    let loc = "1"
    let memo = ram
    let diskk = disk
    let cpuu = cpu

    let email = username + "@gmail.com"
    if (!u) return
    let d = (await Dapszz.onWhatsApp(u.split`@`[0]))[0] || {}
    let password = d.exists ? crypto.randomBytes(5).toString('hex') : t[3]

    // Buat User
    let f = await fetch(domain + "/api/application/users", {
        "method": "POST",
        "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
        },
        "body": JSON.stringify({
            "email": email,
            "username": username,
            "first_name": username,
            "last_name": username,
            "language": "en",
            "password": password.toString()
        })
    })
    let data = await f.json();
    if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
    let user = data.attributes

    // Ambil startup egg
    let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
        "method": "GET",
        "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey
        }
    })
 const now = new Date();
    const expiredDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const garansiDate = new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000);
    
    const formatDate = (date) => tanggal(date.getTime());
    const createdString = formatDate(now);
    const expiredString = formatDate(expiredDate);
    const garansiString = formatDate(garansiDate);  
    m.reply(`*Sedang Membuat Server....*`)
    let data2 = await f2.json();
    let startup_cmd = data2.attributes.startup

    let ctf = `*DATA AKUN SERVER PANEL ANDA*
→ Username : ${user.username}
→ Password : ${password.toString()}
→ ️Login : ${domain}
→ Expired: ${expiredString}
→ Garansi: ${garansiString}
`       
    
    Dapszz.sendMessage(u, {text: `${ctf}`}, {quoted:m})

    // Buat server
    let f3 = await fetch(domain + "/api/application/servers", {
        "method": "POST",
        "headers": {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apikey,
        },
        "body": JSON.stringify({
            "name": name,
            "description": " ",
            "user": user.id,
            "egg": parseInt(egg),
            "docker_image": "hcgcloud/pterodactyl-images:ubuntu-wine",
            "startup": startup_cmd,
            "environment": {
                "MAX_PLAYERS": slot.toString()
            },
            "limits": {
                "memory": memo.toString(),
                "swap": 0,
                "disk": diskk.toString(),
                "io": 500,
                "cpu": cpuu.toString()
            },
            "feature_limits": {
                "databases": 5,
                "backups": 5,
                "allocations": 5
            },
            "deploy": {
                "locations": [parseInt(loc)],
                "dedicated_ip": false,
                "port_range": [],
            }
        })
    })
    let res = await f3.json()
    if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
    let server = res.attributes

    await m.reply(`*SERVER TELAH DI BUAT✅*

ID USER : ${user.id}
ID SERVER : ${server.id}
RAM : ${ram}
DISK : ${disk}
CPU : ${cpu}
SLOT : ${slot}

*USR & PASSWORD TELAH DI KIRIM KE*
*PRIVATE MESSAGE ! SILAHKAN DI CEK*`)
}
break
case "cpanelsamplinux": {
  if (!isCreator && !isPremium) return m.reply(`Khusus Owner Dan Reseller`)
    let t = text.split(',');
    if (t.length < 5) return m.reply(`*Format salah!*

Penggunaan:
${prefix + command} username,nomor,ram,disk,cpu,slot`);

    let username = t[0];
    let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
    let ram = t[2];
    let disk = t[3];
    let cpu = t[4];
    let slot = t[5] ? t[5] : "20";
    let version = "0.3.7";

    if (!u) return;
    let name = username;
    let egg = `${egglinux}`;
    let loc = "1";

    let email = username + "@gmail.com";
    let password = username + Math.floor(1000 + Math.random() * 9000);

    let d = (await Dapszz.onWhatsApp(u.split`@`[0]))[0] || {};
    if (!d.exists) return m.reply("Nomor tidak terdaftar di WhatsApp");

    
    let f = await fetch(domain + "/api/application/users", {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: "Bearer " + apikey
        },
        body: JSON.stringify({
            email: email,
            username: username,
            first_name: username,
            last_name: username,
            language: "en",
            password: password
        })
    });
    let data = await f.json();
    if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
    let user = data.attributes;

    m.reply(`*Sedang Membuat Server SA-MP Linux....*`);

   
    let f3 = await fetch(domain + "/api/application/servers", {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: "Bearer " + apikey
        },
        body: JSON.stringify({
            name: name,
            description: "SA-MP Linux Server",
            user: user.id,
            egg: parseInt(egg),
            docker_image: "ghcr.io/parkervcp/games:samp",
            startup: "./samp03svr",
            environment: {
                Version: version,
                MAX_PLAYERS: slot.toString()
            },
            limits: {
                memory: ram.toString(),
                swap: 0,
                disk: disk.toString(),
                io: 500,
                cpu: cpu.toString()
            },
            feature_limits: {
                databases: 5,
                backups: 5,
                allocations: 5
            },
            deploy: {
                locations: [parseInt(loc)],
                dedicated_ip: false,
                port_range: []
            }
        })
    });
    let res = await f3.json();
    if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2));

    const now = new Date();
    const expiredDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const garansiDate = new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000);
    
    const formatDate = (date) => tanggal(date.getTime());
    const createdString = formatDate(now);
    const expiredString = formatDate(expiredDate);
    const garansiString = formatDate(garansiDate);
    let server = res.attributes;
    let ctf = `*DATA AKUN SERVER PANEL ANDA*\n→ Username : ${user.username}\n→ Password : ${password}\n→ Login : ${domain}\n→
Expired: ${expiredString}\n→
Garansi: ${garansiString}`;
    await Dapszz.sendMessage(u, { text: ctf }, { quoted: m });

    m.reply(`*SERVER SA-MP LINUX TELAH DIBUAT ✅*\n\nID USER : ${user.id}\nID SERVER : ${server.id}\nRAM : ${ram}\nDISK : ${disk}\nCPU : ${cpu}\nMAX PLAYERS : ${slot}\n\n*Username & Password telah dikirim ke Private Chat!*`);
}
break;
