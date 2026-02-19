
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh();

function f4(a5, a6, a7) {

    for (let v8 = 0; v8 < 5; v8++) {

        const v11 = constructor().Float16Array;

        const v16 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

        const v17 = new v11(v16);

        v17[461] = v17;

        try { ("55855").repeat(v1); } catch (e) {}

    }

    function f19() {

        return f19;

    }

    return a6;

}

const t14 = f4(4, f4);

t14();

%OptimizeFunctionOnNextCall(f4);

f4();