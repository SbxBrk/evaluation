
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.7976931348623157e+308,-5.0,1.4342128721717704e+308,-176905.2859538038,8.58289532866085,-1.7976931348623157e+308,758160.0534659354,1.465417439396286e+308,4.0,0.3111031302531039];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = /abc?/musg;
FuzzerInjectionPoint(4);
    function f6(a7, a8) {
FuzzerInjectionPoint(5);
        a7.e = v0;
FuzzerInjectionPoint(6);
        const v9 = a7.e;
FuzzerInjectionPoint(7);
        v9 ?? v9;
FuzzerInjectionPoint(8);
        return eval(v9);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v13 = v5.__proto__;
FuzzerInjectionPoint(11);
    f6(v13);
FuzzerInjectionPoint(12);
    return v13;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(f1, v0, v0);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);