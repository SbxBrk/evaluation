
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array();
FuzzerInjectionPoint(2);
let v3 = 9007199254740992;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        const v7 = ([536870912,4])[1];
FuzzerInjectionPoint(6);
        return v7 >>> v7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
    v3--;
FuzzerInjectionPoint(11);
    let v13 = undefined;
FuzzerInjectionPoint(12);
    v13 = __proto__;
FuzzerInjectionPoint(13);
    function f14(a15, a16, a17) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f14("toString", f4, v3);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4();
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);