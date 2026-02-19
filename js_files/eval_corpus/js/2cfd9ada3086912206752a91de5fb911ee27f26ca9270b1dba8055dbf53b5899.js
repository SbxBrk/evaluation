
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-1000000000000.0,-5.0,0.6143785963344767,430.12309905554366,-5.949827872245488e+307,-5.049383822438276,-598104.7042745329];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Float64Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
class C7 extends Uint8ClampedArray {

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        super();
FuzzerInjectionPoint(9);
        function f11() {
FuzzerInjectionPoint(10);
            try {
FuzzerInjectionPoint(11);
                Float64Array % 6;
FuzzerInjectionPoint(12);
                C7 << C7;
FuzzerInjectionPoint(13);
            } catch(e14) {
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            return this;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        %OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(18);
        f11();
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
const v16 = new C7(Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(22);
new C7(v16, f2);