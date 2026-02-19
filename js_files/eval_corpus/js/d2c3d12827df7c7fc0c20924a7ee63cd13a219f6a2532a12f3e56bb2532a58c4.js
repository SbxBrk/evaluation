
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
        const v12 = {

            [Set](a10, a11) {
FuzzerInjectionPoint(6);
            },

            f: a7,

            __proto__: BigInt64Array,

        };
FuzzerInjectionPoint(10);
        return BigInt64Array;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f5(4, f5);
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F0();
FuzzerInjectionPoint(16);
new F0();
FuzzerInjectionPoint(17);
new F0();
FuzzerInjectionPoint(18);
let v19 = new Uint32Array();
FuzzerInjectionPoint(19);
function f20() {
FuzzerInjectionPoint(20);
    return v19;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
[v19,f20,...BigInt64Array] = f20();