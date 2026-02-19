
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [[]];

function f2() {

    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];

    class C5 {

    }

    new C5();

    class C7 {

    }

    C7.toString();

    ("0A").match();

    for (let v11 = 0; v11 < 5; v11++) {

        class C13 extends WeakMap {

        }

        let v14;

        try { v14 = C5.call(); } catch (e) {}

        [v1];

        function f16(a17, a18) {

            ~v3;

            return a18;

        }

        try { new f16(f16, v14); } catch (e) {}

    }

    v1[127] %= -1000000000.0;

    return f2;

}

f2();

const v22 = f2();

v22();

%OptimizeMaglevOnNextCall(v22);

v22();