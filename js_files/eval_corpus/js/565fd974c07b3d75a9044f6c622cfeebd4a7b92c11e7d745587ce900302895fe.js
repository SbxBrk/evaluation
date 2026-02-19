
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    4294967296 === 4294967296;
FuzzerInjectionPoint(5);
    const v9 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill.call(4294967296);
FuzzerInjectionPoint(6);
    try { v9.toPrecision(v1); } catch (e) {}
FuzzerInjectionPoint(7);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(8);
        v11 >>> v11;
FuzzerInjectionPoint(9);
        const v13 = v4[v11];
FuzzerInjectionPoint(10);
        v13 - v13;
FuzzerInjectionPoint(11);
        [v13,-163530867];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);