
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C7 {

}
FuzzerInjectionPoint(9);
Object.defineProperty(Uint8ClampedArray, "toString", { writable: true, configurable: true, value: f5 });
FuzzerInjectionPoint(10);
class C12 extends Uint8ClampedArray {

    constructor(a14, a15) {
FuzzerInjectionPoint(12);
        super();
FuzzerInjectionPoint(13);
        function f16() {
FuzzerInjectionPoint(14);
            try {
FuzzerInjectionPoint(15);
                Object.defineProperty(C7, 256, { writable: true, configurable: true, value: Float64Array });
FuzzerInjectionPoint(16);
                Float64Array % 6;
FuzzerInjectionPoint(17);
                C12 << C12;
FuzzerInjectionPoint(18);
                0.4834352848245377 >= 6;
FuzzerInjectionPoint(19);
            } catch(e20) {
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            C7[1.0] = Uint16Array;
FuzzerInjectionPoint(22);
            function f21(a22) {
FuzzerInjectionPoint(23);
                return Uint8ClampedArray;
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            f21(a15, C7);
FuzzerInjectionPoint(26);
            return f5;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        f16();
FuzzerInjectionPoint(29);
        %OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(30);
        f16();
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
new C12();
FuzzerInjectionPoint(34);
new C12();