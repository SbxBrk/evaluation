
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array(122).indexOf();
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        return Array;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f7() {
FuzzerInjectionPoint(7);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(8);
            let [,v10,v11,v12] = [536870912,4];
FuzzerInjectionPoint(9);
            f6();
FuzzerInjectionPoint(10);
            f6();
FuzzerInjectionPoint(11);
            f6();
FuzzerInjectionPoint(12);
            %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f7();
FuzzerInjectionPoint(16);
    return a5;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(21);
f4();
FuzzerInjectionPoint(22);