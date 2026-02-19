
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-784351.2525506276,-1000000000000.0,-846.7548156318745,0.45843131972601037,-4.0,-3.5868220751575343e+307,1000.0,-1000000000.0,-3.0,-296495.13411208056];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2 = new WebAssembly.Tag({parameters: ["i32", "f32", "i32", "i64", "i32", "f64", "i64", "i64"]});
FuzzerInjectionPoint(4);
    return typeof v0 !== v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    const v6 = new f1();
FuzzerInjectionPoint(8);
    const v7 = v6.constructor;
FuzzerInjectionPoint(9);
    v7(v7, v7, v7);
FuzzerInjectionPoint(10);
    return f5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);