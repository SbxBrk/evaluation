
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static toString(a3) {

        return -579805.0752462214;

    }

}

const v9 = new SharedArrayBuffer(153, { maxByteLength: 153 });

const v10 = new Float32Array(v9);

Int16Array[0] = C1;

const t8 = constructor().Float16Array;

const v15 = new t8(Int16Array);

v10.set(v15);