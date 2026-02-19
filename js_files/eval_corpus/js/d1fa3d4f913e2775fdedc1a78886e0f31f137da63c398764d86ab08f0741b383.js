
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
gc();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = [-4262,-6,4,6,-3596,-65536,-128,575272816,-4096];
FuzzerInjectionPoint(5);
    v4[1] = v4;
FuzzerInjectionPoint(6);
    Math.expm1(v4);
FuzzerInjectionPoint(7);
    const v7 = Math.round(v4);
FuzzerInjectionPoint(8);
    v7 ** v7;
FuzzerInjectionPoint(9);
    ([33178,-1538714954,-536870912,288788482,-4096]).indexOf;
FuzzerInjectionPoint(10);
    const v14 = {

        __proto__: null,

        n() {
FuzzerInjectionPoint(13);
            super.b;
FuzzerInjectionPoint(14);
            return null;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    try { v14.n(); } catch (e) {}
FuzzerInjectionPoint(18);
    return f3;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
f3();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(23);
f3();