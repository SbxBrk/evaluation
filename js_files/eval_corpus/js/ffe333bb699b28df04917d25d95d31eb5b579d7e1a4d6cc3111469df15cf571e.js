
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = constructor.toString(a1, a1); } catch (e) {}
FuzzerInjectionPoint(4);
    const v5 = constructor(a2, v4, v4, v4);
FuzzerInjectionPoint(5);
    const v6 = v5?.DisposableStack;
FuzzerInjectionPoint(6);
    try { v6(f0, f0, a1, v5); } catch (e) {}
FuzzerInjectionPoint(7);
    const v8 = v5?.TypeError;
FuzzerInjectionPoint(8);
    v8.stackTraceLimit = v8;
FuzzerInjectionPoint(9);
    let v9;
FuzzerInjectionPoint(10);
    try { v9 = new v8(); } catch (e) {}
FuzzerInjectionPoint(11);
    const v10 = v9?.AsyncDisposableStack;
FuzzerInjectionPoint(12);
    let v11;
FuzzerInjectionPoint(13);
    try { v11 = v10(); } catch (e) {}
FuzzerInjectionPoint(14);
    const v12 = v11 ?? v11;
FuzzerInjectionPoint(15);
    try { v11.use(v6, v11, v12, f0); } catch (e) {}
FuzzerInjectionPoint(16);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(17);
        const v16 = "p" + v14;
FuzzerInjectionPoint(18);
        const v17 = v16[1];
FuzzerInjectionPoint(19);
        v17[0] = v17;
FuzzerInjectionPoint(20);
        let v18;
FuzzerInjectionPoint(21);
        try { v18 = v16.trimLeft(); } catch (e) {}
FuzzerInjectionPoint(22);
        try { v18.toString(); } catch (e) {}
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
const v21 = f0();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(29);
f0(v21, f0);
FuzzerInjectionPoint(30);