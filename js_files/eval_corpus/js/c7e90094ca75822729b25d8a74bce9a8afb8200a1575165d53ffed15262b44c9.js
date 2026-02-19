
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { new Int8Array(13215299); } catch (e) {}
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v11 = {

        m(a5, a6) {
FuzzerInjectionPoint(5);
            gc({});
FuzzerInjectionPoint(6);
            return f3;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v11.m();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
const t10 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(13);
t10().formatRangeToParts(-1000000000.0, -5.892561542046475e+307);
FuzzerInjectionPoint(14);
const t12 = d8.serializer.serialize;
FuzzerInjectionPoint(15);
new t12();