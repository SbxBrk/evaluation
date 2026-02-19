
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v1[v2];
FuzzerInjectionPoint(5);
        v1++;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C6 {

    }
FuzzerInjectionPoint(9);
    let v7 = new C6();
FuzzerInjectionPoint(10);
    class C8 extends C6 {

        static #valueOf(a10, a11) {
FuzzerInjectionPoint(12);
            v7 = C6;
FuzzerInjectionPoint(13);
        }

        static ["d"];

    }
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();