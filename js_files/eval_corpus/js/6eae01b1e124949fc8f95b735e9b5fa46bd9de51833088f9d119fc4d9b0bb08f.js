
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v5 = new Uint8ClampedArray(3916);
FuzzerInjectionPoint(3);
    v5.slice(Set, Set)[v5[185]];
FuzzerInjectionPoint(4);
    const v9 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(5);
    let v10;
FuzzerInjectionPoint(6);
    try { v10 = v9.findLastIndex(); } catch (e) {}
FuzzerInjectionPoint(7);
    const v11 = [536870912,4];
FuzzerInjectionPoint(8);
    try { v11.reduce(v10); } catch (e) {}
FuzzerInjectionPoint(9);
    return 3916;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0(f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);