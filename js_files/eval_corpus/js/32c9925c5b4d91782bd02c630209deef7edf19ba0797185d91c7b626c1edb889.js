
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    ("p")[0];
FuzzerInjectionPoint(3);
    const v21 = {

        ..."p",

        f: "p",

        ..."ignoreCase",

        ["p"](a6, a7) {
FuzzerInjectionPoint(8);
            a7.__proto__ = this;
FuzzerInjectionPoint(9);
            a6 >>>= this;
FuzzerInjectionPoint(10);
            return ("ignoreCase")[2708229527];
FuzzerInjectionPoint(11);
        },

        o(a10) {
FuzzerInjectionPoint(13);
            for (let i12 = 0; i12 < 2; i12++) {
FuzzerInjectionPoint(14);
                const v19 = ("p")["normalize"]();
FuzzerInjectionPoint(15);
                try { v19("normalize"); } catch (e) {}
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            return "ignoreCase";
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return v21;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v22 = f0();
FuzzerInjectionPoint(23);
const v23 = f0();
FuzzerInjectionPoint(24);
const v24 = f0();
FuzzerInjectionPoint(25);
class C25 extends f0 {

    n(a27) {
FuzzerInjectionPoint(27);
        for (let i31 = 0, i32 = 10; i31 < i32; i31++, i32--) {
FuzzerInjectionPoint(28);
            gc();
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        return v22;
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
const v42 = new C25();
FuzzerInjectionPoint(34);
v42[6] = v42;
FuzzerInjectionPoint(35);
const v43 = new C25();
FuzzerInjectionPoint(36);
const v44 = new C25();
FuzzerInjectionPoint(37);
try { v44.o(C25); } catch (e) {}
FuzzerInjectionPoint(38);
function F46(a48, a49, a50) {
FuzzerInjectionPoint(39);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(40);
    a48[4];
FuzzerInjectionPoint(41);
    a49[7] = a49;
FuzzerInjectionPoint(42);
    this.h = v23;
FuzzerInjectionPoint(43);
    this.f = a48;
FuzzerInjectionPoint(44);
    this.g = a49;
FuzzerInjectionPoint(45);
    !(typeof v44 === "number");
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v59 = new F46(v42, v22, C25);
FuzzerInjectionPoint(48);
v59.f;
FuzzerInjectionPoint(49);
const v61 = new F46(v24, v23, v44);
FuzzerInjectionPoint(50);
v61.h;
FuzzerInjectionPoint(51);
const v63 = new F46(v61, v43, v59);
FuzzerInjectionPoint(52);
[F46,C25,v63,F46,v23];
FuzzerInjectionPoint(53);
const v65 = [v22,v59];
FuzzerInjectionPoint(54);
[v61];
FuzzerInjectionPoint(55);
function f67() {
FuzzerInjectionPoint(56);
    const v74 = {

        toString(a69, a70) {
FuzzerInjectionPoint(58);
            try { this.toString(a70, v63); } catch (e) {}
FuzzerInjectionPoint(59);
            a69 ?? a69;
FuzzerInjectionPoint(60);
            a70 ?? a70;
FuzzerInjectionPoint(61);
            return this;
FuzzerInjectionPoint(62);
        },

    };
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
f67?.apply;
FuzzerInjectionPoint(66);
const v76 = f67();
FuzzerInjectionPoint(67);
try { v76.toString(v65, v65); } catch (e) {}
FuzzerInjectionPoint(68);
function f78(a79, a80, a81, a82) {
FuzzerInjectionPoint(69);
    a79 <= a79;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
try { f78(v76); } catch (e) {}
FuzzerInjectionPoint(72);
let v85 = 9007199254740991n;
FuzzerInjectionPoint(73);
v85--;