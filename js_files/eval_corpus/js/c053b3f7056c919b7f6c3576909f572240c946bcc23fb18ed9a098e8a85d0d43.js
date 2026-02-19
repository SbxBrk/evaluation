
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 {

    static #g = f0;

    static 1073741823;

    static 6;

    165;

    d = f0;

    static h;

    static {
FuzzerInjectionPoint(11);
        super.f;
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
C1[1073741824] = C1;
FuzzerInjectionPoint(15);
const v4 = C1;
FuzzerInjectionPoint(16);
C1[4];
FuzzerInjectionPoint(17);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(18);
    const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(19);
    class C13 extends Set {

        [v12] = v12;

    }
FuzzerInjectionPoint(22);
    "-12224" in C13;
FuzzerInjectionPoint(23);
    let v16 = undefined;
FuzzerInjectionPoint(24);
    const v17 = {};
FuzzerInjectionPoint(25);
    v16 = "-12224";
FuzzerInjectionPoint(26);
    return a10;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f7("-12224", f7, "-12224");
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(30);
f7(f7, f7, f7);
FuzzerInjectionPoint(31);
/F\x60/mugy;
FuzzerInjectionPoint(32);
gc();
FuzzerInjectionPoint(33);
const v32 = [6,4294967297];
FuzzerInjectionPoint(34);
const v33 = [22730,-15210,-4294967296,-61524,0,10,13];
FuzzerInjectionPoint(35);
const v34 = [7,3,16,9007199254740991];
FuzzerInjectionPoint(36);
function f36(a37, a38, a39, a40) {
FuzzerInjectionPoint(37);
    const v41 = { [Infinity]: a39, g: a40, [-30269n]: Infinity };
FuzzerInjectionPoint(38);
    let v42 = 0;
FuzzerInjectionPoint(39);
    while ((() => {
FuzzerInjectionPoint(40);
            function f44() {
FuzzerInjectionPoint(41);
                [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(42);
                for (let v46 = 0; v46 < 5; v46++) {
FuzzerInjectionPoint(43);
                    Array();
FuzzerInjectionPoint(44);
                    v46 - v46;
FuzzerInjectionPoint(45);
                }
FuzzerInjectionPoint(46);
                return Array;
FuzzerInjectionPoint(47);
            }
FuzzerInjectionPoint(48);
            v42 < 3;
FuzzerInjectionPoint(49);
            return v42;
FuzzerInjectionPoint(50);
        })()) {
FuzzerInjectionPoint(51);
        const v51 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(52);
        function F52(a54, a55) {
FuzzerInjectionPoint(53);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(54);
            this.g = a54;
FuzzerInjectionPoint(55);
        }
FuzzerInjectionPoint(56);
        F52(v51, v51);
FuzzerInjectionPoint(57);
        v32.__proto__;
FuzzerInjectionPoint(58);
        v42++;
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    return v41;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f36(v34, v33, 0.29500440946056994, 2n);
FuzzerInjectionPoint(63);
f36(v34, v32, Infinity, 4294967296n);
FuzzerInjectionPoint(64);
let v61 = 406179702;
FuzzerInjectionPoint(65);
function f64() {
FuzzerInjectionPoint(66);
    const v65 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(67);
    for (let v66 = 0; v66 < 5; v66++) {
FuzzerInjectionPoint(68);
        v61++;
FuzzerInjectionPoint(69);
        v66 & v66;
FuzzerInjectionPoint(70);
        Infinity * v65[v61];
FuzzerInjectionPoint(71);
    }
FuzzerInjectionPoint(72);
    return BigUint64Array;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
f64(v33, f36);
FuzzerInjectionPoint(75);
f64();
FuzzerInjectionPoint(76);
%OptimizeMaglevOnNextCall(f64);
FuzzerInjectionPoint(77);
f64();