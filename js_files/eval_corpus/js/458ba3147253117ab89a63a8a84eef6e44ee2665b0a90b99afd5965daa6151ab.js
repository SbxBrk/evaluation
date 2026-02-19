
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-0.0,0.0,4.829272955552737,1.603051213196659e+308,-909712.2705487906,-142.38562951924666,-889.4083225239904,-2.2250738585072014e-308,4.44592227422506,0.6429142893038315];
FuzzerInjectionPoint(2);
const v1 = [-2.739832643431569e+307];
FuzzerInjectionPoint(3);
class C2 {

    b;

    g = v1;

}
FuzzerInjectionPoint(7);
new C2();
FuzzerInjectionPoint(8);
new C2();
FuzzerInjectionPoint(9);
new C2();
FuzzerInjectionPoint(10);
new Int8Array(v1);
FuzzerInjectionPoint(11);
function f13() {
FuzzerInjectionPoint(12);
    Array();
FuzzerInjectionPoint(13);
    function f17(a18, a19) {
FuzzerInjectionPoint(14);
        return f17;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v21 = new Uint32Array(3127);
FuzzerInjectionPoint(17);
    const v22 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(18);
    for (let v23 = 0; v23 < 5; v23++) {
FuzzerInjectionPoint(19);
        const v29 = {

            valueOf() {
FuzzerInjectionPoint(21);
                const t0 = "dNd";
FuzzerInjectionPoint(22);
                t0[2699094064] -= v22;
FuzzerInjectionPoint(23);
                function F26() {
FuzzerInjectionPoint(24);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
                }
FuzzerInjectionPoint(26);
                class C28 extends F26 {

                    static #h;

                }
FuzzerInjectionPoint(29);
                return v22;
FuzzerInjectionPoint(30);
            },

        };
FuzzerInjectionPoint(32);
        v29.valueOf(v23);
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    let v31 = v21[795];
FuzzerInjectionPoint(35);
    v31--;
FuzzerInjectionPoint(36);
    return f13;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f13();
FuzzerInjectionPoint(39);
f13();
FuzzerInjectionPoint(40);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(41);
f13();