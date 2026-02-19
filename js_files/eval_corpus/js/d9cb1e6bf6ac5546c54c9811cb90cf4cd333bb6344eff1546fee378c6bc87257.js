
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(2);
const v3 = [1e-15,646.3763359711004,-1e-15,-1000000000.0,0.4260356469457214,-5.980583245907436,-2.0,-9.471286737353397,865.7145508523545];
FuzzerInjectionPoint(3);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a7[7] = a7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F4(v2, v3);
FuzzerInjectionPoint(8);
const v11 = [8,-1040648276];
FuzzerInjectionPoint(9);
const t7 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(10);
const v19 = t7().formatRangeToParts(-1000000000.0, -5.892561542046475e+307);
FuzzerInjectionPoint(11);
const v20 = { [v11]: v3, 128: v19 };
FuzzerInjectionPoint(12);
const t11 = d8.serializer.serialize;
FuzzerInjectionPoint(13);
t11(v20);
FuzzerInjectionPoint(14);