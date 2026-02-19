
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #o(a5) {
FuzzerInjectionPoint(3);
        a5 = ("-63530")[this];
FuzzerInjectionPoint(4);
        return this;
FuzzerInjectionPoint(5);
    }

    m(a8, a9) {
FuzzerInjectionPoint(7);
        const t6 = "-63530";
FuzzerInjectionPoint(8);
        t6.length = 268435439;
FuzzerInjectionPoint(9);
        this.__proto__ = a9;
FuzzerInjectionPoint(10);
        new Set();
FuzzerInjectionPoint(11);
        return a8;
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
let v12;
FuzzerInjectionPoint(15);
try { v12 = new C3(); } catch (e) {}
FuzzerInjectionPoint(16);
try { v12.constructor(); } catch (e) {}
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
new C3();
FuzzerInjectionPoint(19);
new C3();
FuzzerInjectionPoint(20);
const v19 = new Uint16Array();
FuzzerInjectionPoint(21);
v19[2];
FuzzerInjectionPoint(22);
const v22 = 8 | 8;
FuzzerInjectionPoint(23);
/\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(24);
function f27(a28, a29) {
FuzzerInjectionPoint(25);
    function f30() {
FuzzerInjectionPoint(26);
        for (let v31 = 0; v31 < 5; v31++) {
FuzzerInjectionPoint(27);
            if (Set <= 3) {
FuzzerInjectionPoint(28);
                v31--;
FuzzerInjectionPoint(29);
            } else {
FuzzerInjectionPoint(30);
                f30 = a28;
FuzzerInjectionPoint(31);
            }
FuzzerInjectionPoint(32);
            try {
FuzzerInjectionPoint(33);
                Uint8Array();
FuzzerInjectionPoint(34);
            } catch(e35) {
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
        return f30;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    return f30;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
class C36 {

    constructor(a38, a39) {
FuzzerInjectionPoint(43);
        const t42 = this.e;
FuzzerInjectionPoint(44);
        t42();
FuzzerInjectionPoint(45);
        %OptimizeFunctionOnNextCall(f27);
FuzzerInjectionPoint(46);
    }

    e = f27;

}
FuzzerInjectionPoint(49);
new C36(C36, f27);
FuzzerInjectionPoint(50);
new C36();
FuzzerInjectionPoint(51);
v22 >> v22;
FuzzerInjectionPoint(52);
new Uint32Array(8);
FuzzerInjectionPoint(53);
16 >> 16;
FuzzerInjectionPoint(54);
16 >> 16;
FuzzerInjectionPoint(55);
const v51 = new Uint16Array(16);
FuzzerInjectionPoint(56);
v51.length;
FuzzerInjectionPoint(57);
v51 ?? v51;
FuzzerInjectionPoint(58);
let v54 = [-2147483647,-55985,10,2143885515,9007199254740990,536870887,1073741824,4096];
FuzzerInjectionPoint(59);
try { v54.lastIndexOf(v19); } catch (e) {}
FuzzerInjectionPoint(60);
v54[3];
FuzzerInjectionPoint(61);
let v57 = [1000,929041641,-77513635,-1024,9327,10000,6,-256];
FuzzerInjectionPoint(62);
function f58() {
FuzzerInjectionPoint(63);
    let v59 = [536870912,4];
FuzzerInjectionPoint(64);
    for (let [i65, i66] = (() => {
FuzzerInjectionPoint(65);
            10 + 10;
FuzzerInjectionPoint(66);
            const v63 = 10 + 10;
FuzzerInjectionPoint(67);
            v63 >>> v63;
FuzzerInjectionPoint(68);
            return [0, 10];
FuzzerInjectionPoint(69);
        })();

        (() => {
FuzzerInjectionPoint(71);
            try {
FuzzerInjectionPoint(72);
            } catch(e67) {
FuzzerInjectionPoint(73);
            }
FuzzerInjectionPoint(74);
            return i65;
FuzzerInjectionPoint(75);
        })();

        ) {
FuzzerInjectionPoint(77);
        [v59,v54,v57] = v57;
FuzzerInjectionPoint(78);
    }
FuzzerInjectionPoint(79);
    const v73 = eval(v59);
FuzzerInjectionPoint(80);
    v73[1] = v73;
FuzzerInjectionPoint(81);
    return v73;
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
f58.caller = f58;
FuzzerInjectionPoint(84);
f58()[1];
FuzzerInjectionPoint(85);
f58();
FuzzerInjectionPoint(86);
%OptimizeMaglevOnNextCall(f58);
FuzzerInjectionPoint(87);
f58();