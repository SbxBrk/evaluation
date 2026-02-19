
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

[536870887,-1,-3,1758240953,-1514062794,-7,-56032];

function f3(a4, a5) {

    C1.onmessage = this;

}

new Worker(f3, { type: "function" });

function f12(a13) {

    const v14 = a13 - a13;

    const v15 = v14 - v14;

    v15 >>> v15;

    ({ 3: a13, __proto__: a13 })[1];

}

f12();

f12();

%OptimizeFunctionOnNextCall(f12);

f12();