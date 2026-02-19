
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        255 == 58449n;
FuzzerInjectionPoint(4);
        const v9 = [0.2852872233913738,0.0,0.6082738598103906,-516896.39061594807,-1000000000.0,1.905922599748635,2.220446049250313e-16,-57.64243055992631,0.6277016736591534,-1.0];
FuzzerInjectionPoint(5);
        function f10(a11, a12) {
FuzzerInjectionPoint(6);
            v9.length;
FuzzerInjectionPoint(7);
            return f3;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return f1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v14 = f3();
FuzzerInjectionPoint(12);
    function F15(a17, a18, a19, a20) {
FuzzerInjectionPoint(13);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
        this(v14);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    Int8Array % -4294967295;
FuzzerInjectionPoint(17);
    return -4294967295;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);