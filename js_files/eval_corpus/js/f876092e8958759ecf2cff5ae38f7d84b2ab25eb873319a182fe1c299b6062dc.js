
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #b;

}
FuzzerInjectionPoint(4);
const v4 = new C3();
FuzzerInjectionPoint(5);
const v5 = new C3();
FuzzerInjectionPoint(6);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
    return { __proto__: a10, f: 9007199254740991, [536870888]: 1.5554632819502635e+308 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f8(C3, 3.0, v5);
FuzzerInjectionPoint(10);
f8(v4);
FuzzerInjectionPoint(11);
const v17 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(12);
const v21 = new BigInt64Array();
FuzzerInjectionPoint(13);
const v22 = v21.constructor;
FuzzerInjectionPoint(14);
let v23;
FuzzerInjectionPoint(15);
try { v23 = new v22(v17); } catch (e) {}
FuzzerInjectionPoint(16);
const v24 = [v17];
FuzzerInjectionPoint(17);
function f25() {
FuzzerInjectionPoint(18);
    const v28 = {

        a: v23,

        [v24]: 3.0,

        h: 9007199254740991,

        ...v5,

        __proto__: v24,

        valueOf() {
FuzzerInjectionPoint(25);
            const t0 = "dNd";
FuzzerInjectionPoint(26);
            t0[2699094064] -= v24;
FuzzerInjectionPoint(27);
            return this;
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    return v28.valueOf(v28, v28, 64, v28, v28);
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
try { f25.__defineSetter__(); } catch (e) {}
FuzzerInjectionPoint(33);
for (let v31 = 0; v31 < 100; v31++) {
FuzzerInjectionPoint(34);
    f25();
FuzzerInjectionPoint(35);
}