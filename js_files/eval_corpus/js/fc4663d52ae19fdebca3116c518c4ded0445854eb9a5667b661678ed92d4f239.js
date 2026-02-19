
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("object").bold().codePointAt();
FuzzerInjectionPoint(2);
const v3 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(3);
const v4 = [-5.0,-4.0];
FuzzerInjectionPoint(4);
const v5 = [0.30727188819323914];
FuzzerInjectionPoint(5);
const v6 = v5.splice(v5, v4);
FuzzerInjectionPoint(6);
function F7(a9, a10, a11) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    a9.toString().toLocaleUpperCase(this);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F7(v6);
FuzzerInjectionPoint(11);
const v15 = new F7(v3);
FuzzerInjectionPoint(12);
const t11 = v15.constructor;
FuzzerInjectionPoint(13);
new t11(F7);
FuzzerInjectionPoint(14);