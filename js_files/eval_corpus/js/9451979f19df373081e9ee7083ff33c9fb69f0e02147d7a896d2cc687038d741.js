
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Proxy(F0, {});
FuzzerInjectionPoint(5);
const v5 = [0.30727188819323914];
FuzzerInjectionPoint(6);
const v7 = constructor(constructor, Proxy, Proxy, constructor, constructor);
FuzzerInjectionPoint(7);
function F8(a10, a11, a12) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    this.g = a10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = new F8(F8, v7, constructor);
FuzzerInjectionPoint(12);
const v14 = v13.constructor;
FuzzerInjectionPoint(13);
v7.__proto__ = v4;
FuzzerInjectionPoint(14);
const v15 = new v14(F8);
FuzzerInjectionPoint(15);
const t14 = v15.g;
FuzzerInjectionPoint(16);
new t14(v5, constructor);
FuzzerInjectionPoint(17);