
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.__proto__;
FuzzerInjectionPoint(4);
    a5 < a5;
FuzzerInjectionPoint(5);
    this.h = a6;
FuzzerInjectionPoint(6);
    this.c = -58671;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F3.length;
FuzzerInjectionPoint(9);
const v10 = new F3(-1485624665, 979633102);
FuzzerInjectionPoint(10);
const v11 = new F3(979633102, 979633102);
FuzzerInjectionPoint(11);
v11.h;
FuzzerInjectionPoint(12);
const v13 = new F3(-58671, -1485624665);
FuzzerInjectionPoint(13);
function f14(a15, a16) {
FuzzerInjectionPoint(14);
    a16.c;
FuzzerInjectionPoint(15);
    const v26 = {

        toString(a19, a20, a21) {
FuzzerInjectionPoint(17);
            const v22 = new F3(a15, a15);
FuzzerInjectionPoint(18);
            try {
FuzzerInjectionPoint(19);
                a16.n(v22, v10, v11);
FuzzerInjectionPoint(20);
            } catch(e24) {
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            const v25 = %WasmStruct();
FuzzerInjectionPoint(23);
            return a16;
FuzzerInjectionPoint(24);
        },

        ...v13,

        35: -58671,

    };
FuzzerInjectionPoint(28);
    return v26;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f14(-58671, v11);
FuzzerInjectionPoint(31);
const v28 = f14(979633102, v11);
FuzzerInjectionPoint(32);
v28[35] = v28;
FuzzerInjectionPoint(33);
f14(-58671, v28);
FuzzerInjectionPoint(34);
function f30() {
FuzzerInjectionPoint(35);
    const v31 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(36);
    v31[6] = v31;
FuzzerInjectionPoint(37);
    Date();
FuzzerInjectionPoint(38);
    for (let v34 = 0; v34 < 5; v34++) {
FuzzerInjectionPoint(39);
        const v35 = v31[v34];
FuzzerInjectionPoint(40);
        -v35;
FuzzerInjectionPoint(41);
        const v39 = [/(aT)/mudgiy];
FuzzerInjectionPoint(42);
        const v40 = { arguments: v39, type: "function" };
FuzzerInjectionPoint(43);
        v40.b = v40;
FuzzerInjectionPoint(44);
        v35 * v35;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    return Date;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f30();
FuzzerInjectionPoint(49);
f30();
FuzzerInjectionPoint(50);
%OptimizeMaglevOnNextCall(f30);
FuzzerInjectionPoint(51);
const v45 = f30()?.constructor;
FuzzerInjectionPoint(52);
try { new v45(v11); } catch (e) {}