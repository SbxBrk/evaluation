
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static get a() {
FuzzerInjectionPoint(3);
        super[-4.0] = "maxByteLength";
FuzzerInjectionPoint(4);
        const t3 = "maxByteLength";
FuzzerInjectionPoint(5);
        const t4 = t3("maxByteLength", -4.0, "maxByteLength", "maxByteLength");
FuzzerInjectionPoint(6);
        t4.a = -4.0;
FuzzerInjectionPoint(7);
        return -4.0;
FuzzerInjectionPoint(8);
    }

    static m(a7) {
FuzzerInjectionPoint(10);
        return a7 = "maxByteLength" < a7;
FuzzerInjectionPoint(11);
    }

    ["maxByteLength"] = -1073741824;

}
FuzzerInjectionPoint(14);
function f9(a10) {
FuzzerInjectionPoint(15);
    return Array ?? Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
C3.constructor = f9;
FuzzerInjectionPoint(18);
const v13 = C3.maxByteLength;
FuzzerInjectionPoint(19);
const v14 = new C3();
FuzzerInjectionPoint(20);
function f15() {
FuzzerInjectionPoint(21);
    C3.d += v13;
FuzzerInjectionPoint(22);
    return !C3;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v14.constructor = f15;
FuzzerInjectionPoint(25);
const v17 = new C3();
FuzzerInjectionPoint(26);
v17.constructor = f15;
FuzzerInjectionPoint(27);
function f18(a19, a20, a21) {
FuzzerInjectionPoint(28);
    const t27 = a19?.constructor;
FuzzerInjectionPoint(29);
    new t27();
FuzzerInjectionPoint(30);
    const v38 = {

        f: a19,

        5: "maxByteLength",

        get g() {
FuzzerInjectionPoint(34);
            for (let v25 = 0; v25 < 250; v25++) {
FuzzerInjectionPoint(35);
                v25 < 2;
FuzzerInjectionPoint(36);
                const v28 = {};
FuzzerInjectionPoint(37);
                const t3 = {};
FuzzerInjectionPoint(38);
                t3.b = v25;
FuzzerInjectionPoint(39);
                const t5 = {};
FuzzerInjectionPoint(40);
                t5.a = C3;
FuzzerInjectionPoint(41);
                v25++;
FuzzerInjectionPoint(42);
                function F33(a35, a36) {
FuzzerInjectionPoint(43);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(44);
                }
FuzzerInjectionPoint(45);
                new F33();
FuzzerInjectionPoint(46);
            }
FuzzerInjectionPoint(47);
        },

    };
FuzzerInjectionPoint(49);
    return v38;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f18(v14, C3, C3);
FuzzerInjectionPoint(52);
f18(C3, v17, C3);
FuzzerInjectionPoint(53);
[0.0,-1.155229840756433e+308,-236.52711416172406,Infinity,-1000000.0,-3.0];
FuzzerInjectionPoint(54);
7.058418359952977 - 7.058418359952977;
FuzzerInjectionPoint(55);
const v46 = new Int32Array();
FuzzerInjectionPoint(56);
const v49 = v46["toSorted"](URIError);
FuzzerInjectionPoint(57);
try { v49.filter(f18); } catch (e) {}