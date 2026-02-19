
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
const v4 = new WeakMap();
FuzzerInjectionPoint(6);
class C6 {

}
FuzzerInjectionPoint(8);
Uint16Array[Symbol] = Array;
FuzzerInjectionPoint(9);
const v10 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(10);
const v12 = new BigInt64Array();
FuzzerInjectionPoint(11);
function f13() {
FuzzerInjectionPoint(12);
    const v19 = {

        valueOf() {
FuzzerInjectionPoint(14);
            try { this(-268435456, v12); } catch (e) {}
FuzzerInjectionPoint(15);
            ("dNd").padEnd();
FuzzerInjectionPoint(16);
            const t1 = "dNd";
FuzzerInjectionPoint(17);
            t1[2699094064] -= v10;
FuzzerInjectionPoint(18);
            const v18 = { __proto__: v4, [v2]: C6 };
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    v19.valueOf();
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
for (let v21 = 0; v21 < 100; v21++) {
FuzzerInjectionPoint(24);
    f13();
FuzzerInjectionPoint(25);
}