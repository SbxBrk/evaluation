
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float32Array[1] = Float32Array;
FuzzerInjectionPoint(2);
const v1 = [1.9415470184845791,4.0,1000.0,-4.0,1000.0,-1.0,-52111.12740318,Infinity,1.4259183765595812e+308,0.6980793122527034];
FuzzerInjectionPoint(3);
v1.fill();
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    v1.shift();
FuzzerInjectionPoint(6);
    v1.length *= 5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5(Uint8Array);
FuzzerInjectionPoint(9);
Float32Array[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(10);
function f11(a12) {
FuzzerInjectionPoint(11);
    const t10 = ({ [Float32Array]: Uint8Array }).undefined;
FuzzerInjectionPoint(12);
    new t10(Float32Array);
FuzzerInjectionPoint(13);
    return a12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f11(f11());
FuzzerInjectionPoint(16);
f11();
FuzzerInjectionPoint(17);