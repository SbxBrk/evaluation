
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
WeakSet.toString = f0;
FuzzerInjectionPoint(5);
const v6 = [-268435456,WeakSet,WeakSet,[2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity]];
FuzzerInjectionPoint(6);
const v7 = v6.toLocaleString();
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f11() {
FuzzerInjectionPoint(11);
    return f11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f12(a13) {
FuzzerInjectionPoint(14);
    try {
FuzzerInjectionPoint(15);
        Worker(v7);
FuzzerInjectionPoint(16);
    } catch(e16) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return -268435456;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
Object.defineProperty(f8, "b", { configurable: true, enumerable: true, get: f11, set: f12 });
FuzzerInjectionPoint(21);
f8.b = f8;
FuzzerInjectionPoint(22);
v7.lastIndexOf();
FuzzerInjectionPoint(23);