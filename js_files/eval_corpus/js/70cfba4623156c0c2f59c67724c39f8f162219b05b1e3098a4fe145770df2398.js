
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(102);
FuzzerInjectionPoint(2);
new Int32Array(Int32Array);
FuzzerInjectionPoint(3);
new Uint16Array(77);
FuzzerInjectionPoint(4);
[0.10055498698753096,-1000000000000.0,Infinity,6.832361605920331e+307,5.511168777265706,1.7976931348623157e+308,1000000.0,-5.0];
FuzzerInjectionPoint(5);
[994071.3853776671,-1000.0];
FuzzerInjectionPoint(6);
[-2.2250738585072014e-308,-3.0,-428.0858371145724,2.4165731253246356,0.40039654000445957,-1000000000000.0,-1000000000000.0,1000000.0,-15.442165855969847,1.7976931348623157e+308];
FuzzerInjectionPoint(7);
const v12 = [-784351.2525506276,-1000000000000.0,-846.7548156318745,0.45843131972601037,-4.0,-3.5868220751575343e+307,1000.0,-1000000000.0,-3.0,-296495.13411208056];
FuzzerInjectionPoint(8);
function f13() {
FuzzerInjectionPoint(9);
    let v14 = new WebAssembly.Tag({parameters: ["i32", "f32", "i32", "i64", "i32", "f64", "i64", "i64"]});
FuzzerInjectionPoint(10);
    return typeof v12 !== v14;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f17() {
FuzzerInjectionPoint(13);
    const v18 = new f13();
FuzzerInjectionPoint(14);
    const v19 = v18.constructor;
FuzzerInjectionPoint(15);
    v19(v19, v19, v19);
FuzzerInjectionPoint(16);
    return f17;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f17();
FuzzerInjectionPoint(19);
f17();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f17);
FuzzerInjectionPoint(21);
f17();
FuzzerInjectionPoint(22);