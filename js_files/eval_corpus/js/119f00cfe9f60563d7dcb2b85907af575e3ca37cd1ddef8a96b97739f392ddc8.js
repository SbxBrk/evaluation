
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5.385085696280174,-200260.32533542602,3.0,677849.8338213211,3.662663586241626,1.0,3.6141290019475782,-1.0,-562.6296775613744];
FuzzerInjectionPoint(2);
const v1 = [1371822476,9007199254740991,65537,-15,268435456,-1050694879,-4294967295];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    let v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    v3[5] = v3;
FuzzerInjectionPoint(6);
    let v4 = 0;
FuzzerInjectionPoint(7);
    do {
FuzzerInjectionPoint(8);
        v0.length = v4;
FuzzerInjectionPoint(9);
        v4++;
FuzzerInjectionPoint(10);
    } while (v4 < 1)
FuzzerInjectionPoint(11);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(12);
        v3[v8];
FuzzerInjectionPoint(13);
        v3 = v1;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v10 = f2();
FuzzerInjectionPoint(18);
function f11() {
FuzzerInjectionPoint(19);
    return v10;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v10.constructor = f11;
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(24);
f2();
FuzzerInjectionPoint(25);