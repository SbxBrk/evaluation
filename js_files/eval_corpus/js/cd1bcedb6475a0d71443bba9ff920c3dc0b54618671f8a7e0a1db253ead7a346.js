
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v4 = ~Math.log2();
FuzzerInjectionPoint(3);
    v4 += 4294967296;
FuzzerInjectionPoint(4);
    for (let i7 = 0, i8 = 10; i8; eval(), i8--) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C16 {

    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();