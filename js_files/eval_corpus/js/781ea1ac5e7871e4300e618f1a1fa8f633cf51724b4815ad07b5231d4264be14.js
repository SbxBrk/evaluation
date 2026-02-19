
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Int8Array(178088607);
FuzzerInjectionPoint(2);
new Int16Array(536870888, Int16Array, v5, Int16Array);
FuzzerInjectionPoint(3);
new BigUint64Array(913, Int16Array);
FuzzerInjectionPoint(4);
function f12() {
FuzzerInjectionPoint(5);
    const v15 = {

        get cause() {
FuzzerInjectionPoint(7);
            return f12;
FuzzerInjectionPoint(8);
        },

        dotAll: 2.2250738585072014e-308,

    };
FuzzerInjectionPoint(11);
    return f12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v16 = f12();
FuzzerInjectionPoint(14);
f12(v16, v16, 8);
FuzzerInjectionPoint(15);
const v19 = /9[\ca]/dgy;
FuzzerInjectionPoint(16);
class C20 extends v16 {

    [v19] = v19;

}
FuzzerInjectionPoint(19);
new C20();
FuzzerInjectionPoint(20);
new C20();