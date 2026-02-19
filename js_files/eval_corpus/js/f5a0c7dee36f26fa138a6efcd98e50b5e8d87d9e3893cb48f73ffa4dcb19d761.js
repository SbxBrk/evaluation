
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(2);
const v1 = [-5.0,-4.0];
FuzzerInjectionPoint(3);
const v2 = [0.30727188819323914];
FuzzerInjectionPoint(4);
const v4 = constructor();
FuzzerInjectionPoint(5);
const v5 = v4.eval(v4);
FuzzerInjectionPoint(6);
const v6 = constructor(v5, v5);
FuzzerInjectionPoint(7);
function F7(a9, a10, a11) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    a10[1];
FuzzerInjectionPoint(10);
    a11--;
FuzzerInjectionPoint(11);
    this.g = a9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v14 = new F7(v0, v1);
FuzzerInjectionPoint(14);
const t13 = v14.constructor;
FuzzerInjectionPoint(15);
const v16 = new t13(F7, v1);
FuzzerInjectionPoint(16);
const t15 = v16.g;
FuzzerInjectionPoint(17);
new t15(v2, v6, constructor);
FuzzerInjectionPoint(18);