
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return 6n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v10 = [-Infinity];
FuzzerInjectionPoint(5);
const v11 = [1000.0,4.0,1e-15,2.220446049250313e-16,0.0];
FuzzerInjectionPoint(6);
switch (v10) {

    case v11:
FuzzerInjectionPoint(8);
        break;
FuzzerInjectionPoint(9);
    default:
FuzzerInjectionPoint(10);
        break;
FuzzerInjectionPoint(11);
    case undefined:
FuzzerInjectionPoint(12);
        break;
FuzzerInjectionPoint(13);
    case f3:
FuzzerInjectionPoint(14);
        break;
FuzzerInjectionPoint(15);
    case v10:
FuzzerInjectionPoint(16);
        break;
FuzzerInjectionPoint(17);
}