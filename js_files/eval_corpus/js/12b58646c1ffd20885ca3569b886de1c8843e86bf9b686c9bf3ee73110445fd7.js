
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = /Y(a)\1/viy;

    const v2 = /(?:a+)+/ugy;

    v2.h = v2;

    const v3 = /D(?:ab)|cde(a\1)rxyz{1,}BdX87*/mviy;

    v3.b = v3;

    /la{12z}a\q*/mgiy.exec(v1);

    /o[^123]/mdvsgi;

    return v1;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();