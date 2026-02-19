
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.0,-7.738217313738913,-Infinity];
FuzzerInjectionPoint(2);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(4);
        function f6() {
FuzzerInjectionPoint(5);
            let v7 = new WebAssembly.Global({ value: "f64", mutable: true }, inf);
FuzzerInjectionPoint(6);
            return v0;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        this.toString = f6;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v8 = new C2(-3, -3);
FuzzerInjectionPoint(12);
function f9() {
FuzzerInjectionPoint(13);
    return -3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
class C10 extends f9 {

}
FuzzerInjectionPoint(17);
function f11() {
FuzzerInjectionPoint(18);
    return v8;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
Object.defineProperty(C10, "toString", { configurable: true, enumerable: true, get: f11 });
FuzzerInjectionPoint(21);
this.inf = C10;
FuzzerInjectionPoint(22);
const v13 = [C2,v0,-3,v8];
FuzzerInjectionPoint(23);
try { v13.join(); } catch (e) {}