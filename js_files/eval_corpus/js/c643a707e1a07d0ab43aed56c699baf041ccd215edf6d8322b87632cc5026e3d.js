
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 0.6605149937330983;
FuzzerInjectionPoint(3);
    const v2 = v1--;
FuzzerInjectionPoint(4);
    class C3 {

    }
FuzzerInjectionPoint(6);
    function f4() {
FuzzerInjectionPoint(7);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
            a6 >>> a6;
FuzzerInjectionPoint(9);
            return v1;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f5(v1);
FuzzerInjectionPoint(12);
        class C11 {

            [C3] = f5;

        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f4();
FuzzerInjectionPoint(17);
    f4();
FuzzerInjectionPoint(18);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(19);
    f4();
FuzzerInjectionPoint(20);
    return v2;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v15 = new f0();
FuzzerInjectionPoint(23);
v15.constructor();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();