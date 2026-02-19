
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        g: -677348.0286349363,

        get a() {
FuzzerInjectionPoint(5);
            return `e${0.01916964444945002}bigint${-677348.0286349363}symbol`;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C6 extends f0 {

}
FuzzerInjectionPoint(12);
const v7 = new C6();
FuzzerInjectionPoint(13);
class C8 {

    constructor(a10, a11, a12, a13) {
FuzzerInjectionPoint(15);
        Object.defineProperty(a10, "g", { configurable: true, enumerable: true, get: f0, set: f0 });
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C8(f0);
FuzzerInjectionPoint(19);
new C8(v7);
FuzzerInjectionPoint(20);
new C8(f0);