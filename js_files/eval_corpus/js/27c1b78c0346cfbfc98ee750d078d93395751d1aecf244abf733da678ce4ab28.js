
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.0,-1.3320971469155696e+308,-1.6996419267302555e+308,-1000000.0];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v5 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(4);
    const v6 = v5.pop();
FuzzerInjectionPoint(5);
    v6 + v6;
FuzzerInjectionPoint(6);
    v6 - v6;
FuzzerInjectionPoint(7);
    const v9 = {};
FuzzerInjectionPoint(8);
    v9.d = v9;
FuzzerInjectionPoint(9);
    Proxy.name = Proxy;
FuzzerInjectionPoint(10);
    const v11 = new Proxy(v5, v9);
FuzzerInjectionPoint(11);
    v11[1] = v11;
FuzzerInjectionPoint(12);
    v11[1] = v11;
FuzzerInjectionPoint(13);
    const v12 = v11.slice(4294967296);
FuzzerInjectionPoint(14);
    try { v12.findLast(v0); } catch (e) {}
FuzzerInjectionPoint(15);
    v12[0] = v6;
FuzzerInjectionPoint(16);
    const v14 = v12.push(1997678962n);
FuzzerInjectionPoint(17);
    BigInt.e = BigInt;
FuzzerInjectionPoint(18);
    BigInt["asIntN"](16, 1721327078n);
FuzzerInjectionPoint(19);
    v14 - v14;
FuzzerInjectionPoint(20);
    return v11;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f3(f3(4294967296));
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(24);
f3(1997678962n);
FuzzerInjectionPoint(25);