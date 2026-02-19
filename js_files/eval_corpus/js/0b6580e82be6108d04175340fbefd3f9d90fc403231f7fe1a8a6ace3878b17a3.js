
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-2147483648,257];
FuzzerInjectionPoint(2);
[128,-1475116333,-59611,16,-3388,2147483648,268435456];
FuzzerInjectionPoint(3);
class C4 {

    get f() {
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
class C14 extends Uint8ClampedArray {

    constructor(a16, a17) {
FuzzerInjectionPoint(9);
        super(186);
FuzzerInjectionPoint(10);
        function f18() {
FuzzerInjectionPoint(11);
            try {
FuzzerInjectionPoint(12);
                const v19 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(13);
                const v20 = {};
FuzzerInjectionPoint(14);
                const v22 = new Proxy(v19, v20);
FuzzerInjectionPoint(15);
                v22.flat(v22, v20, v22);
FuzzerInjectionPoint(16);
                ("test").indexOf(C4);
FuzzerInjectionPoint(17);
            } catch(e25) {
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            function f26(a27) {
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            f26(a17);
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        %OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(24);
        f18();
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
new C14();
FuzzerInjectionPoint(28);
new C14();