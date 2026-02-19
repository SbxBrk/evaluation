
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    get h() {
FuzzerInjectionPoint(3);
        let v5;
FuzzerInjectionPoint(4);
        try { v5 = ("callee").charAt(-4294967295); } catch (e) {}
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            return -4294967295;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return v5;
FuzzerInjectionPoint(9);
    }

    static [-4294967295];

    #h = "callee";

    ["callee"] = -5.0;

}
FuzzerInjectionPoint(14);
C3.e = C3;
FuzzerInjectionPoint(15);
const v7 = new C3();
FuzzerInjectionPoint(16);
new C3();
FuzzerInjectionPoint(17);
const v9 = new C3();
FuzzerInjectionPoint(18);
const v10 = v9?.constructor;
FuzzerInjectionPoint(19);
try { new v10(); } catch (e) {}
FuzzerInjectionPoint(20);
let v12;
FuzzerInjectionPoint(21);
try { v12 = v7(); } catch (e) {}
FuzzerInjectionPoint(22);
v12 ?? v12;
FuzzerInjectionPoint(23);
C3[8];
FuzzerInjectionPoint(24);
const v15 = %WasmArray();
FuzzerInjectionPoint(25);
const v16 = %WasmArray();
FuzzerInjectionPoint(26);
const v17 = v7[7];
FuzzerInjectionPoint(27);
v17 ?? v17;
FuzzerInjectionPoint(28);
[534101.4590147359,-584840.1128802651,-7.37248472979959e+307,2.4590381520547897e+307,-35323.719511105795];
FuzzerInjectionPoint(29);
const v20 = [338.93046611241016,5.0,702.6017939148701,-1e-15];
FuzzerInjectionPoint(30);
v20[3] = v20;
FuzzerInjectionPoint(31);
const v21 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(32);
function f22() {
FuzzerInjectionPoint(33);
    -998670.1038658428 === -998670.1038658428;
FuzzerInjectionPoint(34);
    -998670.1038658428 / -998670.1038658428;
FuzzerInjectionPoint(35);
    const v28 = {

        ..."-971541597",

        get f() {
FuzzerInjectionPoint(38);
        },

        ..."-971541597",

        c: "-971541597",

        g: -998670.1038658428,

    };
FuzzerInjectionPoint(43);
    return v28;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
const v29 = f22();
FuzzerInjectionPoint(46);
const v30 = f22();
FuzzerInjectionPoint(47);
class C31 {

    #a;

}
FuzzerInjectionPoint(50);
try { new C31(); } catch (e) {}
FuzzerInjectionPoint(51);
const v33 = new C31();
FuzzerInjectionPoint(52);
const v34 = v33?.constructor;
FuzzerInjectionPoint(53);
try { new v34(); } catch (e) {}
FuzzerInjectionPoint(54);
class C36 {

    static set h(a38) {
FuzzerInjectionPoint(56);
    }

    static 2597613627 = C31;

    static [v33] = v33;

    f;

    static 1073741823;

}
FuzzerInjectionPoint(62);
const v39 = new C36();
FuzzerInjectionPoint(63);
for (let v40 = 0; v40 < 5; v40++) {
FuzzerInjectionPoint(64);
    try { ("p").codePointAt(); } catch (e) {}
FuzzerInjectionPoint(65);
    C36["p" + v40] = v40;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
const v44 = f22();
FuzzerInjectionPoint(68);
v44[8];
FuzzerInjectionPoint(69);
v44[1] = v44;
FuzzerInjectionPoint(70);
let v46 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(71);
try { v46.grow(v21); } catch (e) {}
FuzzerInjectionPoint(72);
C36[v29] = v39;
FuzzerInjectionPoint(73);
Symbol.for(Symbol);
FuzzerInjectionPoint(74);
try { Symbol.sup(v30, f22, v10); } catch (e) {}
FuzzerInjectionPoint(75);
Symbol.for(Symbol);
FuzzerInjectionPoint(76);
v30 ?? v30;
FuzzerInjectionPoint(77);
v30 ?? v30;